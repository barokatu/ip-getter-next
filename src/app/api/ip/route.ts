import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Get IP from various headers (in order of priority)
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const cfConnectingIp = request.headers.get('cf-connecting-ip');
  
  let ip: string | null = null;
  
  // x-forwarded-for can contain multiple IPs, take the first one (client IP)
  if (forwardedFor) {
    ip = forwardedFor.split(',')[0].trim();
  } else if (realIp) {
    ip = realIp;
  } else if (cfConnectingIp) {
    ip = cfConnectingIp;
  }
  
  // Fallback: In development, this might be localhost
  if (!ip) {
    ip = '127.0.0.1';
  }

  return NextResponse.json({
    ip,
    timestamp: new Date().toISOString(),
  });
}

