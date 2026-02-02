import { supabase } from "../integrations/supabase/client";
import { Enums } from "../integrations/supabase/types";

export const seedMarketplaceData = async (userId: string) => {
    console.log("Starting seed process for user:", userId);

    const applications = [
        {
            user_id: userId,
            visa_type: 'study' as Enums<'visa_type'>,
            destination_country: 'Canada',
            purpose: 'Masters in Computer Science at University of Toronto',
            travel_date: '2025-08-15',
            status: 'submitted' as Enums<'application_status'>,
            notes: 'All documents uploaded. Waiting for biometric appointment.'
        },
        {
            user_id: userId,
            visa_type: 'work' as Enums<'visa_type'>,
            destination_country: 'Germany',
            purpose: 'Software Engineer role at TechCorp Berlin',
            travel_date: '2025-10-01',
            status: 'under_review' as Enums<'application_status'>,
            notes: 'Employer sponsorship letter verified.'
        },
        {
            user_id: userId,
            visa_type: 'business' as Enums<'visa_type'>,
            destination_country: 'USA',
            purpose: 'Attending CES 2025 in Las Vegas',
            travel_date: '2025-01-05',
            status: 'approved' as Enums<'application_status'>,
            notes: 'Visa issued. Valid for 10 years.'
        },
        {
            user_id: userId,
            visa_type: 'tourism' as Enums<'visa_type'>,
            destination_country: 'Switzerland',
            purpose: 'Family vacation in Alps',
            travel_date: '2025-06-20',
            status: 'completed' as Enums<'application_status'>,
            notes: 'Trip completed successfully.'
        }
    ];

    const contactMessages = [
        {
            name: 'Michael Chen',
            email: 'michael.c@example.com',
            phone: '+1234567890',
            subject: 'Question about PR requirements',
            message: 'I am looking for information regarding the Express Entry program for Canada. Can you help?',
            status: 'new'
        },
        {
            name: 'Sarah Miller',
            email: 'sarah.m@example.com',
            phone: '+9876543210',
            subject: 'Urgent: Passport return status',
            message: 'My interview was completed last week. When can I expect my passport back?',
            status: 'new'
        },
        {
            name: 'David Wilson',
            email: 'david.w@example.com',
            phone: '+1122334455',
            subject: 'Inquiry for Corporate Visas',
            message: 'We are looking to send 10 employees for training in the UK. Do you offer group discounts?',
            status: 'responded'
        }
    ];

    try {
        // Check if we already have data to avoid duplicates (optional)
        const { count } = await supabase
            .from('visa_applications')
            .select('*', { count: 'exact', head: true });

        if (count && count > 5) {
            console.log("Data already exists, skipping seed.");
            return { success: true, message: "Data already exists. No new data added." };
        }

        const { error: appError } = await supabase.from('visa_applications').insert(applications);
        if (appError) throw appError;

        const { error: msgError } = await supabase.from('contact_messages').insert(contactMessages);
        if (msgError) throw msgError;

        console.log("Seed successful!");
        return { success: true, message: "Marketplace data seeded successfully!" };
    } catch (error: any) {
        console.error("Seed error:", error);
        return { success: false, message: error.message || "An error occurred during seeding" };
    }
};
