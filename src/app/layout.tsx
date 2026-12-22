import type {Metadata,Viewport} from 'next';import type {ReactNode} from 'react';import {ClientChrome} from '@/components/client-chrome';import './globals.css';
export const metadata:Metadata={title:'Shamsan Nasir | Full-Stack Developer',description:'Selected software projects, engineering experiments and developer journal.',...(process.env.NEXT_PUBLIC_SITE_URL?{metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL)}:{})};
export const viewport:Viewport={themeColor:'#101116',colorScheme:'dark'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><ClientChrome/>{children}</body></html>}
