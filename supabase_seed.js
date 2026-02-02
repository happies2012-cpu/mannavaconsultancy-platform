import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const userId = process.argv[2];

if (!supabaseUrl || !supabaseKey) {
    console.error("❌ Missing Supabase credentials in .env");
    process.exit(1);
}

if (!userId) {
    console.error("❌ Please provide a user ID: node supabase_seed.js <user_id>");
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const applications = [
    {
        user_id: userId,
        visa_type: 'study',
        destination_country: 'Canada',
        purpose: 'Masters in Computer Science at University of Toronto',
        travel_date: '2025-08-15',
        status: 'submitted',
        notes: 'All documents uploaded. Waiting for biometric appointment.'
    },
    {
        user_id: userId,
        visa_type: 'work',
        destination_country: 'Germany',
        purpose: 'Software Engineer role at TechCorp Berlin',
        travel_date: '2025-10-01',
        status: 'under_review',
        notes: 'Employer sponsorship letter verified.'
    },
    {
        user_id: userId,
        visa_type: 'business',
        destination_country: 'USA',
        purpose: 'Attending CES 2025 in Las Vegas',
        travel_date: '2025-01-05',
        status: 'approved',
        notes: 'Visa issued. Valid for 10 years.'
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
    }
];

async function seed() {
    console.log(`🌱 Seeding data for user ${userId}...`);

    try {
        const { error: appError } = await supabase.from('visa_applications').insert(applications);
        if (appError) throw appError;
        console.log("✅ Visa applications seeded.");

        const { error: msgError } = await supabase.from('contact_messages').insert(contactMessages);
        if (msgError) throw msgError;
        console.log("✅ Contact messages seeded.");

        console.log("✨ Seeding completed successfully!");
    } catch (error) {
        console.error("❌ Seed error:", error.message);
    }
}

seed();
