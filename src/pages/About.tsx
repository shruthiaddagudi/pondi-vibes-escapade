const About = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">About Pondicherry</h1>
          <p className="text-2xl cursive text-primary">A slice of France in India</p>
        </div>

        <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
          <p className="text-lg leading-relaxed">
            Pondicherry, also known as Puducherry, is a charming coastal town on the southeastern coast of India. Once a French colonial settlement, it retains a unique blend of French architecture, Indian culture, and spiritual heritage.
          </p>

          <div className="bg-secondary/30 border-l-4 border-primary p-6 rounded-r-xl my-8">
            <p className="text-2xl cursive text-primary text-center">
              "A slice of France in India."
            </p>
          </div>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">A Brief History</h2>
          <p className="text-lg leading-relaxed">
            The French East India Company established a settlement here in 1674, and Pondicherry remained under French control until 1954. This long colonial history has left an indelible mark on the town's architecture, cuisine, and culture.
          </p>
          <p className="text-lg leading-relaxed">
            Today, the French Quarter still feels like a corner of Europe, with its tree-lined boulevards, mustard-yellow colonial villas, quaint bakeries, and cobblestone streets adorned with bougainvillea.
          </p>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">Culture & Identity</h2>
          <p className="text-lg leading-relaxed">
            Pondicherry is a melting pot of cultures. You'll hear Tamil, French, and English spoken on the streets. The spiritual influence of Sri Aurobindo Ashram and the experimental township of Auroville adds a layer of contemplative serenity to the town.
          </p>
          <p className="text-lg leading-relaxed">
            From sunrise yoga sessions to evening strolls along the promenade, from filter coffee in Tamil cafés to croissants in French bistros, Pondicherry offers a harmonious blend of two worlds.
          </p>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">Why Visit?</h2>
          <p className="text-lg leading-relaxed">
            Whether you seek tranquility, cultural immersion, or simply a picturesque coastal escape, Pondicherry welcomes you with open arms. Its pastel-hued charm, rich history, and gentle pace make it an unforgettable destination.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
