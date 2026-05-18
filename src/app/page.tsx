import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Apresentacao from '@/components/Apresentacao';
import InstagramVideos from '@/components/InstagramVideos';
import Modalidades from '@/components/Modalidades';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Apresentacao />
        <InstagramVideos />
        <Modalidades />
      </main>
      <Footer />
    </>
  );
}
