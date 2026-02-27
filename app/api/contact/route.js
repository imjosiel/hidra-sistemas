// Contact Form API Route
import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, company, message, product } = body

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Save to database
    const contactRequest = await prisma.contactRequest.create({
      data: {
        name,
        email,
        company: company || null,
        message,
        product: product || null,
      },
    })

    return NextResponse.json(
      { 
        success: true, 
        message: 'Contact request submitted successfully',
        id: contactRequest.id 
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit contact request' },
      { status: 500 }
    )
  }
}
