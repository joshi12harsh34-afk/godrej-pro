import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, unitType, message } = body;

        // Validation errors array
        const errors: string[] = [];

        // Validate name
        if (!name || typeof name !== 'string' || !name.trim()) {
            errors.push('Full name is required');
        } else if (name.trim().length < 2) {
            errors.push('Name must be at least 2 characters long');
        } else if (name.trim().length > 255) {
            errors.push('Name must be less than 255 characters');
        }

        // Validate phone
        if (!phone || typeof phone !== 'string' || !phone.trim()) {
            errors.push('Phone number is required');
        } else {
            // Extract digits only for validation
            const digitsOnly = phone.replace(/\D/g, '');
            if (digitsOnly.length < 10) {
                errors.push('Phone number must contain at least 10 digits');
            } else if (digitsOnly.length > 15) {
                errors.push('Phone number is too long');
            }
        }

        // Validate email if provided
        if (email && typeof email === 'string' && email.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.trim())) {
                errors.push('Please provide a valid email address');
            } else if (email.trim().length > 255) {
                errors.push('Email must be less than 255 characters');
            }
        }

        // Validate unit type if provided
        const validUnitTypes = ['2bhk', '3bhk', '3bhk-study', '3bhk-sr', '4bhk'];
        if (unitType && typeof unitType === 'string' && !validUnitTypes.includes(unitType)) {
            errors.push('Please select a valid unit type');
        }

        // Validate message if provided
        if (message && typeof message === 'string' && message.length > 5000) {
            errors.push('Message must be less than 5000 characters');
        }

        // Return validation errors if any
        if (errors.length > 0) {
            return NextResponse.json(
                { error: errors.join(', ') },
                { status: 400 }
            );
        }

        // Sanitize inputs
        const sanitizedName = name.trim();
        const sanitizedPhone = phone.trim();
        const sanitizedEmail = email?.trim() || null;
        const sanitizedUnitType = unitType?.trim() || null;
        const sanitizedMessage = message?.trim() || null;

        // Normalize phone number (extract digits only) for comparison
        const normalizedPhone = sanitizedPhone.replace(/\D/g, '');

        // Check if a contact with this phone number already exists
        // We compare by extracting all digits from both stored and incoming phone numbers
        const checkQuery = `
            SELECT id, submitted_count, name, phone
            FROM contacts 
            WHERE REGEXP_REPLACE(phone, '[^0-9]', '', 'g') = $1
            LIMIT 1
        `;
        const checkResult = await db.query(checkQuery, [normalizedPhone]);

        if (checkResult.rows.length > 0) {
            // Contact exists, increment submitted_count
            const existingContact = checkResult.rows[0];
            const newCount = (existingContact.submitted_count || 1) + 1;

            const updateQuery = `
                UPDATE contacts 
                SET submitted_count = $1, 
                    updated_at = NOW()
                WHERE id = $2
                RETURNING id, submitted_count
            `;
            const updateResult = await db.query(updateQuery, [newCount, existingContact.id]);

            return NextResponse.json({
                success: false,
                duplicate: true,
                message: 'This form has already been submitted with these details.',
                submittedCount: updateResult.rows[0].submitted_count,
            }, { status: 409 }); // 409 Conflict status code
        }

        // No existing contact found, insert new record
        const insertQuery = `
            INSERT INTO contacts (name, email, phone, unit_type, message, submitted_count, created_at)
            VALUES ($1, $2, $3, $4, $5, 1, NOW())
            RETURNING id, submitted_count
        `;
        const values = [sanitizedName, sanitizedEmail, sanitizedPhone, sanitizedUnitType, sanitizedMessage];

        const result = await db.query(insertQuery, values);

        return NextResponse.json({
            success: true,
            message: 'Enquiry submitted successfully',
            id: result.rows[0].id,
            submittedCount: result.rows[0].submitted_count,
        });
    } catch (error: any) {
        console.error('Database error:', error);
        
        // Handle specific database errors
        if (error.code === '42P01') {
            return NextResponse.json(
                { error: 'Database table not found. Please run migrations.' },
                { status: 500 }
            );
        }
        
        return NextResponse.json(
            { error: 'Internal Server Error', details: error.message },
            { status: 500 }
        );
    }
}
