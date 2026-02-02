import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, File, X, CheckCircle, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface UploadedDocument {
    id: string;
    name: string;
    type: string;
    size: number;
    url: string;
    status: 'uploading' | 'success' | 'error';
    progress: number;
}

const DocumentUpload = () => {
    const { user } = useAuth();
    const [documents, setDocuments] = useState<UploadedDocument[]>([]);
    const [documentType, setDocumentType] = useState<string>("");
    const [isDragging, setIsDragging] = useState(false);

    const documentTypes = [
        { value: "passport", label: "Passport" },
        { value: "photo", label: "Passport Photo" },
        { value: "education", label: "Educational Certificates" },
        { value: "experience", label: "Work Experience Letters" },
        { value: "financial", label: "Financial Documents" },
        { value: "medical", label: "Medical Reports" },
        { value: "police", label: "Police Clearance" },
        { value: "other", label: "Other Documents" },
    ];

    const handleFileSelect = async (files: FileList | null) => {
        if (!files || files.length === 0 || !user) {
            if (!user) {
                toast.error("Please login to upload documents");
            }
            return;
        }

        if (!documentType) {
            toast.error("Please select a document type");
            return;
        }

        const fileArray = Array.from(files);

        // Validate file types
        const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        const invalidFiles = fileArray.filter(file => !allowedTypes.includes(file.type));

        if (invalidFiles.length > 0) {
            toast.error("Only PDF, JPG, PNG, and DOC files are allowed");
            return;
        }

        // Validate file sizes (max 10MB per file)
        const oversizedFiles = fileArray.filter(file => file.size > 10 * 1024 * 1024);
        if (oversizedFiles.length > 0) {
            toast.error("File size must be less than 10MB");
            return;
        }

        // Create initial document entries
        const newDocuments: UploadedDocument[] = fileArray.map(file => ({
            id: Math.random().toString(36).substring(7),
            name: file.name,
            type: documentType,
            size: file.size,
            url: '',
            status: 'uploading' as const,
            progress: 0,
        }));

        setDocuments(prev => [...prev, ...newDocuments]);

        // Upload files
        for (let i = 0; i < fileArray.length; i++) {
            const file = fileArray[i];
            const docId = newDocuments[i].id;

            try {
                // Create unique file path
                const fileExt = file.name.split('.').pop();
                const fileName = `${user.id}/${documentType}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

                // Upload to Supabase Storage
                const { data: uploadData, error: uploadError } = await supabase.storage
                    .from('documents')
                    .upload(fileName, file, {
                        cacheControl: '3600',
                        upsert: false,
                    });

                if (uploadError) throw uploadError;

                // Get public URL
                const { data: { publicUrl } } = supabase.storage
                    .from('documents')
                    .getPublicUrl(fileName);

                // Save document metadata to database
                const { error: dbError } = await supabase
                    .from('user_documents')
                    .insert({
                        user_id: user.id,
                        document_type: documentType,
                        file_name: file.name,
                        file_path: fileName,
                        file_url: publicUrl,
                        file_size: file.size,
                        mime_type: file.type,
                    });

                if (dbError) throw dbError;

                // Update document status
                setDocuments(prev =>
                    prev.map(doc =>
                        doc.id === docId
                            ? { ...doc, status: 'success' as const, progress: 100, url: publicUrl }
                            : doc
                    )
                );

                toast.success(`${file.name} uploaded successfully`);
            } catch (error: any) {
                console.error('Upload error:', error);
                setDocuments(prev =>
                    prev.map(doc =>
                        doc.id === docId
                            ? { ...doc, status: 'error' as const }
                            : doc
                    )
                );
                toast.error(`Failed to upload ${file.name}: ${error.message}`);
            }
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        handleFileSelect(e.dataTransfer.files);
    };

    const removeDocument = (id: string) => {
        setDocuments(prev => prev.filter(doc => doc.id !== id));
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Upload Documents</CardTitle>
                <CardDescription>
                    Upload your visa application documents. Accepted formats: PDF, JPG, PNG, DOC (Max 10MB per file)
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Document Type Selection */}
                <div className="space-y-2">
                    <Label htmlFor="documentType">Document Type *</Label>
                    <Select value={documentType} onValueChange={setDocumentType}>
                        <SelectTrigger id="documentType">
                            <SelectValue placeholder="Select document type" />
                        </SelectTrigger>
                        <SelectContent>
                            {documentTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                    {type.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Drag and Drop Zone */}
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${isDragging
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                >
                    <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm font-medium mb-2">
                        Drag and drop files here, or click to browse
                    </p>
                    <p className="text-xs text-muted-foreground mb-4">
                        PDF, JPG, PNG, DOC up to 10MB
                    </p>
                    <Input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        onChange={(e) => handleFileSelect(e.target.files)}
                        className="hidden"
                        id="file-upload"
                        disabled={!documentType || !user}
                    />
                    <Label htmlFor="file-upload">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={!documentType || !user}
                            onClick={() => document.getElementById('file-upload')?.click()}
                        >
                            Select Files
                        </Button>
                    </Label>
                </div>

                {/* Uploaded Documents List */}
                {documents.length > 0 && (
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold">Uploaded Documents</h3>
                        {documents.map((doc) => (
                            <div
                                key={doc.id}
                                className="flex items-center gap-3 p-3 border rounded-lg"
                            >
                                <File className="h-8 w-8 text-primary flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{doc.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatFileSize(doc.size)} • {documentTypes.find(t => t.value === doc.type)?.label}
                                    </p>
                                    {doc.status === 'uploading' && (
                                        <Progress value={doc.progress} className="h-1 mt-2" />
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    {doc.status === 'success' && (
                                        <CheckCircle className="h-5 w-5 text-green-500" />
                                    )}
                                    {doc.status === 'error' && (
                                        <AlertCircle className="h-5 w-5 text-destructive" />
                                    )}
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => removeDocument(doc.id)}
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!user && (
                    <p className="text-sm text-muted-foreground text-center">
                        Please <a href="/login" className="text-primary hover:underline">login</a> to upload documents
                    </p>
                )}
            </CardContent>
        </Card>
    );
};

export default DocumentUpload;
