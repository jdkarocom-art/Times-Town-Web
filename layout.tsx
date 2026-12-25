import type {Metadata} from 'next';
import './globals.css';
import Shell from '../components/Shell';
export const metadata:Metadata={title:'Times Town Private Limited | Built for What’s Next',description:'Discover Times Town Private Limited and its businesses: JD KARO, Times Town Infrastructure and Times Town Enterprises.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
