import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, phone, interestedIn, visitDate, visitTime } = body

    const errors: string[] = []

    // Name
    if (!name || typeof name !== 'string' || !name.trim()) {
      errors.push('Full name is required')
    } else if (name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long')
    } else if (name.trim().length > 255) {
      errors.push('Name must be less than 255 characters')
    }

    // Phone
    if (!phone || typeof phone !== 'string' || !phone.trim()) {
      errors.push('Phone number is required')
    } else {
      const digitsOnly = phone.replace(/\D/g, '')
      if (digitsOnly.length < 10) {
        errors.push('Phone number must contain at least 10 digits')
      } else if (digitsOnly.length > 15) {
        errors.push('Phone number is too long')
      }
    }

    // Interested In
    const validOptions = [
      '2bhk',
      '3bhk',
      '3bhk-3t',
      '3bhk-study',
      '3bhk-sr',
      '4bhk',
    ]
    if (!interestedIn || typeof interestedIn !== 'string') {
      errors.push('Interested In is required')
    } else if (!validOptions.includes(interestedIn)) {
      errors.push('Please select a valid option for Interested In')
    }

    // Preferred date
    if (!visitDate || typeof visitDate !== 'string') {
      errors.push('Preferred visit date is required')
    } else {
      const date = new Date(visitDate)
      if (Number.isNaN(date.getTime())) {
        errors.push('Preferred visit date is invalid')
      }
    }

    // Preferred time
    if (!visitTime || typeof visitTime !== 'string' || !visitTime.trim()) {
      errors.push('Preferred visit time is required')
    } else if (visitTime.length > 50) {
      errors.push('Preferred visit time is too long')
    }

    if (errors.length > 0) {
      return NextResponse.json({ error: errors.join(', ') }, { status: 400 })
    }

    const sanitizedName = name.trim()
    const sanitizedPhone = phone.trim()
    const sanitizedInterestedIn = interestedIn.trim()
    const sanitizedDate = visitDate.trim()
    const sanitizedTime = visitTime.trim()

    const insertQuery = `
      INSERT INTO visit_requests (
        name,
        phone,
        interested_in,
        preferred_date,
        preferred_time
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id
    `

    const values = [
      sanitizedName,
      sanitizedPhone,
      sanitizedInterestedIn,
      sanitizedDate,
      sanitizedTime,
    ]

    const result = await db.query(insertQuery, values)

    return NextResponse.json(
      {
        success: true,
        message: 'Visit scheduled successfully',
        id: result.rows[0].id,
      },
      { status: 200 },
    )
  } catch (error: any) {
    console.error('Error saving visit request:', error)
    return NextResponse.json(
      { error: 'Internal Server Error', details: error.message },
      { status: 500 },
    )
  }
}


