import {
  CalendarDays,
  MapPin,
  Users,
  Phone,
  Landmark,
  IndianRupee,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/context/LanguageContext';
import poster from '@/assets/festival/makara-pongala-2027.webp';

const LotusMark = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg
    viewBox="0 0 48 48"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M24 44c-1.4-7.2 2.4-13.8 9-18 1.5-1 3.2.6 2.5 2.2C33.2 35.4 29.2 41 24 44z" />
    <path d="M24 44c1.4-7.2-2.4-13.8-9-18-1.5-1-3.2.6-2.5 2.2C14.8 35.4 18.8 41 24 44z" />
    <path d="M24 44c-4.2-6.2-4.4-13.6-1.3-20.4.7-1.5 2.9-1.5 3.6 0C29.4 30.4 29.2 37.8 24 44z" />
    <path d="M24 42c-6.6-9.6-15.6-13.6-22.8-14-1.6-.1-2.4 2-.9 2.8C11.4 35.6 18.2 39.4 24 42z" />
    <path d="M24 42c6.6-9.6 15.6-13.6 22.8-14 1.6-.1 2.4 2 .9 2.8C36.6 35.6 29.8 39.4 24 42z" />
    <ellipse cx="24" cy="20.5" rx="4" ry="5.5" />
  </svg>
);

const UpcomingFestival = () => {
  const { language, t } = useLanguage();
  const festival = t.festival;

  return (
    <section
      id="upcoming-festival"
      className="scroll-mt-20 md:scroll-mt-24 py-16 sm:py-20 bg-background"
    >
      <div className="container mx-auto px-6 sm:px-8">
        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-primary to-secondary mb-4 shadow-soft animate-float">
            <LotusMark className="w-8 h-8 text-white" />
          </div>

          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary"
            style={{
              fontFamily: "Georgia, 'Noto Serif Malayalam', serif",
            }}
          >
            {festival.title}
          </h2>
        </div>

        <Card className="overflow-hidden border-primary/20 shadow-soft bg-card">
          <div
            className={`grid grid-cols-1 gap-0 ${
              language === 'ml' ? 'lg:grid-cols-[46%_54%]' : 'lg:grid-cols-2'
            }`}
          >
            {/* LEFT SIDE — EVENT DETAILS */}
            <div className="min-w-0 p-5 sm:p-8 lg:p-8 space-y-6">
              {/* Event Name */}
              <div>
                <h3
                  className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary leading-snug"
                  style={{
                    fontFamily: "Georgia, 'Noto Serif Malayalam', serif",
                  }}
                >
                  {festival.eventName}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {festival.intro}
                </p>
              </div>

              {/* Festival Date and Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-primary/15 bg-muted/40 p-4">
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <CalendarDays className="w-5 h-5 shrink-0" />

                    <span className="text-sm font-semibold">
                      {festival.dateLabel}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-foreground leading-relaxed">
                    {festival.date}
                  </p>
                </div>

                <div className="rounded-xl border border-primary/15 bg-muted/40 p-4">
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <MapPin className="w-5 h-5 shrink-0" />

                    <span className="text-sm font-semibold">
                      {festival.venueLabel}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-foreground leading-relaxed">
                    {festival.venue}
                  </p>
                </div>
              </div>

              {/* Pongala Registration */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-primary shrink-0" />

                  <h3 className="text-lg sm:text-xl font-bold text-foreground">
                    {festival.participationTitle}
                  </h3>
                </div>

                {festival.participation.map((point) => (
                  <p
                    key={point}
                    className="text-sm sm:text-base text-muted-foreground leading-relaxed"
                  >
                    {point}
                  </p>
                ))}
              </div>

              {/* Registration Deadline */}
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <CalendarDays className="w-5 h-5 shrink-0" />

                  <span className="text-sm font-semibold">
                    {festival.deadlineLabel}
                  </span>
                </div>

                <p className="text-lg sm:text-xl font-bold text-primary">
                  {festival.deadline}
                </p>
              </div>

              {/* Pongala Kit Charge */}
              <div className="rounded-xl border border-primary/20 bg-muted/40 p-5 text-center">
                <div className="flex items-center justify-center gap-2 mb-2 text-primary">
                  <IndianRupee className="w-5 h-5" />

                  <span className="font-semibold">
                    {festival.kitChargeLabel}
                  </span>
                </div>

                <p className="text-3xl font-bold text-primary">
                  {festival.kitCharge}
                </p>
              </div>

              {/* Contact Information */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />

                  <h3 className="text-lg sm:text-xl font-bold text-foreground">
                    {festival.contactTitle}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {festival.contactNumbers.map((number) => (
                    <a
                      key={number}
                      href={`tel:+91${number}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {number}
                    </a>
                  ))}
                </div>
              </div>

              {/* Temple Committee */}
              <div className="border-t border-primary/15 pt-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 w-9 h-9 rounded-full bg-gradient-to-br from-primary/15 to-secondary/15 flex items-center justify-center flex-shrink-0">
                    <Landmark className="w-4 h-4 text-primary" />
                  </div>

                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {festival.footerLabel}
                    </p>

                    <p className="text-base font-bold text-foreground">
                      {festival.footer}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE — ORIGINAL POSTER */}
            <div className="min-w-0 p-5 sm:p-6 lg:p-8 lg:pl-4 flex items-start">
              <div className="w-full self-start rounded-2xl overflow-hidden border border-primary/20 shadow-soft bg-muted/20">
                <img
                  src={poster}
                  alt={festival.posterAlt}
                  className="block w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default UpcomingFestival;
