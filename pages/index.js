import Head from 'next/head';
export default function Home(){
  return(<>
    <Head><title>Golden Hour Outdoor Living</title><link rel='icon' href='/favicon.ico'/><link rel='manifest' href='/manifest.json'/></Head>
    <main className='min-h-screen p-8 text-center'>
      <h1 className='text-5xl font-bold text-rose-700'>GOLDEN HOUR</h1>
      <p className='mt-2 text-xl'>Outdoor Living</p>
      <a href='#quote' className='inline-block mt-6 px-4 py-2 rounded-lg text-white' style={{backgroundImage:'linear-gradient(135deg,#C67A7A,#A75E5E)'}}>Request a Quote</a>
    </main>
    <section id='quote' className='py-16'><div className='max-w-xl mx-auto text-left'>
      <h2 className='text-2xl font-bold mb-4'>Request a Quote</h2>
      <form action='https://formsubmit.co/info@goldenhouroutdoor.com' method='POST' className='space-y-4'>
        <input type='hidden' name='_next' value='/thank-you'/>
        <input type='text' name='name' placeholder='Full name' required className='border p-2 w-full'/>
        <input type='email' name='email' placeholder='Email' required className='border p-2 w-full'/>
        <input type='text' name='phone' placeholder='Phone' required className='border p-2 w-full'/>
        <textarea name='message' placeholder='Tell us about your project' required className='border p-2 w-full'></textarea>
        <button type='submit' className='px-4 py-2 rounded-lg text-white' style={{backgroundImage:'linear-gradient(135deg,#C67A7A,#A75E5E)'}}>Submit</button>
      </form></div></section>
  </>);}
