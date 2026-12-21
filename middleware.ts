import {NextRequest,NextResponse} from 'next/server';
export function middleware(req:NextRequest){if(!req.cookies.get('octa_session'))return NextResponse.redirect(new URL('/prijava',req.url));return NextResponse.next()}
export const config={matcher:['/fajlovi/:path*']};
