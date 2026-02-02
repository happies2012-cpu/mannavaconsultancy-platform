// Edge Function for sending email notifications
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

interface EmailRequest {
    to: string
    subject: string
    applicationId: string
    status: string
    userName: string
    message?: string
}

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const { to, subject, applicationId, status, userName, message }: EmailRequest = await req.json()

        // Email template based on status
        const getEmailTemplate = (status: string) => {
            const templates: Record<string, string> = {
                submitted: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1e40af;">Application Submitted Successfully</h2>
            <p>Dear ${userName},</p>
            <p>Your visa application <strong>#${applicationId}</strong> has been successfully submitted.</p>
            <p>Our team will review your application and get back to you within 2-3 business days.</p>
            <p>You can track your application status anytime by logging into your dashboard.</p>
            <br/>
            <p>Best regards,<br/>Mannava Consultancy Team</p>
          </div>
        `,
                under_review: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1e40af;">Application Under Review</h2>
            <p>Dear ${userName},</p>
            <p>Your visa application <strong>#${applicationId}</strong> is now under review.</p>
            <p>Our consultants are carefully reviewing your documents and application details.</p>
            <p>We'll notify you once the review is complete.</p>
            <br/>
            <p>Best regards,<br/>Mannava Consultancy Team</p>
          </div>
        `,
                approved: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #16a34a;">Congratulations! Application Approved</h2>
            <p>Dear ${userName},</p>
            <p>Great news! Your visa application <strong>#${applicationId}</strong> has been approved.</p>
            <p>Please log in to your dashboard to view the next steps and download your approval documents.</p>
            ${message ? `<p><strong>Additional Information:</strong> ${message}</p>` : ''}
            <br/>
            <p>Best regards,<br/>Mannava Consultancy Team</p>
          </div>
        `,
                rejected: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #dc2626;">Application Status Update</h2>
            <p>Dear ${userName},</p>
            <p>We regret to inform you that your visa application <strong>#${applicationId}</strong> requires additional review.</p>
            ${message ? `<p><strong>Reason:</strong> ${message}</p>` : ''}
            <p>Please contact our support team for more information and guidance on next steps.</p>
            <br/>
            <p>Best regards,<br/>Mannava Consultancy Team</p>
          </div>
        `,
                documents_required: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #f97316;">Additional Documents Required</h2>
            <p>Dear ${userName},</p>
            <p>Your visa application <strong>#${applicationId}</strong> requires additional documents.</p>
            ${message ? `<p><strong>Required Documents:</strong> ${message}</p>` : ''}
            <p>Please upload the required documents through your dashboard as soon as possible.</p>
            <br/>
            <p>Best regards,<br/>Mannava Consultancy Team</p>
          </div>
        `,
            }

            return templates[status] || templates['submitted']
        }

        // Send email using Resend
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
                from: 'Mannava Consultancy <notifications@mannavaconsultancy.com>',
                to: [to],
                subject: subject || `Application Status Update - #${applicationId}`,
                html: getEmailTemplate(status),
            }),
        })

        const data = await res.json()

        if (!res.ok) {
            throw new Error(data.message || 'Failed to send email')
        }

        return new Response(
            JSON.stringify({ success: true, data }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200,
            },
        )
    } catch (error) {
        return new Response(
            JSON.stringify({ error: error.message }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 400,
            },
        )
    }
})
