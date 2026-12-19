import Image from 'next/image';

const EVENT_IMAGES = [
  {
    src: '/images/86f721ff-fda5-41ec-bcbf-571fc0a6bb56.JPG',
    title: 'People in Motion',
    caption: 'Field teams and practical workforce solutions in action.',
  },
  {
    src: '/images/1686667a-3274-473f-9bc3-53c7a39aa275.JPG',
    title: 'Working Together',
    caption: 'Building stronger partnerships across the market.',
  },
  {
    src: '/images/227142a3-4dc4-43a3-be05-8144b61ee2b0.JPG',
    title: 'Operational Excellence',
    caption: 'Reliable systems, people and processes behind every result.',
  },
  {
    src: '/images/45394dd4-70e7-4034-b310-e236b53ebd28.JPG',
    title: 'Team Development',
    caption: 'Growing capability through collaboration and learning.',
  },
  {
    src: '/images/4f6a20d7-9854-4c28-b57a-65117e48a2d4.JPG',
    title: 'Business Connections',
    caption: 'Creating meaningful connections that move businesses forward.',
  },
  {
    src: '/images/94245382-a56d-4952-8388-041ebaf2fd33.JPG',
    title: 'On the Ground',
    caption: 'Hands-on support where people and business meet.',
  },
  {
    src: '/images/0ec8a091-8f88-45bd-9fba-2a27a74838e6.JPG',
    title: 'Shared Progress',
    caption: 'A closer look at the people behind our work.',
  },
  {
    src: '/images/e33c8d87-f24a-4d9d-9c0a-24454b14bda9.JPG',
    title: 'Growth in Practice',
    caption: 'Turning strategy into visible, sustainable progress.',
  },
  {
    src: '/team/newteam.jpeg',
    title: 'The Keyline Team',
    caption: 'Building people. Transforming businesses. Driving growth.',
  },
] as const;

export default function EventsPage() {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F2]/70 backdrop-blur-[2px] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
            Keyline moments
          </span>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#121C32] sm:text-6xl">
            Events &amp; <span className="text-[#F56900]">Highlights</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#646D7A] sm:text-lg">
            A visual record of the people, partnerships and practical work that
            shape Keyline Growth Partners.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EVENT_IMAGES.map((event, index) => (
            <article
              key={event.src}
              className={`group overflow-hidden rounded-[28px] border border-white/70 bg-white/80 shadow-[0_20px_60px_-38px_rgba(18,28,50,0.45)] ${
                index === 0 ? 'sm:row-span-2' : ''
              }`}
            >
              <div className={`image-sheen relative ${index === 0 ? 'aspect-[4/5] sm:h-full' : 'aspect-[4/3]'}`}>
                <Image
                  src={event.src}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424]/75 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <span className="font-display text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F7A366]">
                    0{index + 1}
                  </span>
                  <h2 className="mt-1 font-display text-xl font-extrabold">{event.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">{event.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
