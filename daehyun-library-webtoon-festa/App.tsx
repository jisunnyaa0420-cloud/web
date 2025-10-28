import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EventDetails from './components/EventDetails';
import PastEvents from './components/PastEvents';
import LibraryInfo from './components/LibraryInfo';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-rose-200 to-amber-200 text-gray-800">
      <Header />
      <main>
        <Hero />
        <EventDetails />
        <PastEvents />
        <LibraryInfo />
      </main>
      <Footer />
    </div>
  );
};

export default App;