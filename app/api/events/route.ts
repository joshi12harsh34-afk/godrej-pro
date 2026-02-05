import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      event_name,
      event_type,
      session_id,
      path,
      event_source_url,
      search_params,
      email,
      phone,
      name,
      fbp,
      fbc,
      payload,
      element,
      element_label,
    } = body || {}

    if (!event_name || !event_type) {
      return NextResponse.json(
        { error: 'event_name and event_type are required' },
        { status: 400 },
      )
    }

    const userAgent = request.headers.get('user-agent') || null
    const referer = request.headers.get('referer') || null
    const acceptLanguage = request.headers.get('accept-language') || null

    const forwardedFor = request.headers.get('x-forwarded-for')
    const ipAddress =
      forwardedFor?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      null

    const headersSnapshot = {
      referer,
      'accept-language': acceptLanguage,
      'user-agent': userAgent,
    }

    const mergedPayload = {
      ...(payload || {}),
      element: element || null,
      element_label: element_label || null,
    }

    const insertQuery = `
      INSERT INTO event_logs (
        event_name,
        event_type,
        session_id,
        path,
        event_source_url,
        search_params,
        email,
        phone,
        name,
        fbp,
        fbc,
        user_agent,
        ip_address,
        headers,
        payload
      )
      VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15::jsonb)
      RETURNING id
    `

    const values = [
      event_name,
      event_type,
      session_id || null,
      path || null,
      event_source_url || null,
      search_params ? JSON.stringify(search_params) : JSON.stringify({}),
      email || null,
      phone || null,
      name || null,
      fbp || null,
      fbc || null,
      userAgent,
      ipAddress,
      JSON.stringify(headersSnapshot),
      JSON.stringify(mergedPayload),
    ]

    await db.query(insertQuery, values)

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error logging event:', error)
    return NextResponse.json(
      { error: 'Failed to log event', details: error?.message || String(error) },
      { status: 500 },
    )
  }
}


