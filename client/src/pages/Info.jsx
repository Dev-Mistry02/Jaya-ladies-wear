import {useLocation} from 'react-router-dom';
const content={
 '/about':['Our story','Jaya Ladies Wear celebrates the grace, strength and individuality of every woman. We curate contemporary Indian fashion with timeless craftsmanship, thoughtful details and accessible luxury.'],
 '/contact':['Contact us','We would love to hear from you. Email hello@jayaladieswear.com or call +91 99999 99999. Our team is available Monday to Saturday, 9 AM to 6 PM IST.'],
 '/size-guide':['Size guide','Choose your usual size for a comfortable fit. XS: 32", S: 34", M: 36", L: 38", XL: 40" chest. Measurements are approximate and may vary by style.'],
 '/privacy':['Privacy policy','We collect only information required to fulfil orders and improve your experience. Cash-on-delivery details are used solely to process and deliver your order.'],
 '/terms':['Terms of service','By using Jaya Ladies Wear, you agree to provide accurate order information and to use the website lawfully. Product availability and pricing may change.'],
 '/faqs':['Frequently asked questions','How do I place an order? Add items to your bag and complete checkout. How can I contact Jaya? Email hello@jayaladieswear.com. For sizing help, visit our size guide.'],
 '/journal':['The Jaya journal','Stories, styling inspiration and thoughtful guides for celebrating your personal style, coming soon.']
};
export default function Info(){const [title,body]=content[useLocation().pathname]||['Jaya Ladies Wear','Explore our latest collections and discover fashion made for every version of you.'];return <main className="container-wide py-16"><div className="mx-auto max-w-3xl bg-white p-8 sm:p-14"><p className="eyebrow">Jaya Ladies Wear</p><h1 className="mt-3 text-5xl">{title}</h1><p className="mt-8 leading-8 text-brown/70">{body}</p></div></main>}
