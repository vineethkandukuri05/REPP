import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SiteHeader, SiteFooter } from '../components/SiteChrome';

/** A real screenshot of the signed-in app (files live in client/public/screenshots). */
function Screenshot({ src, alt }) {
  return (
    <figure className="w-full bg-ink p-1.5 md:p-2 rounded-sm">
      <img src={src} alt={alt} loading="lazy" className="block w-full h-auto rounded-[2px] bg-surface" />
    </figure>
  );
}

const FEATURE_ROWS = [
  {
    title: 'Diet plans built around Indian food and your budget',
    body: 'REPP calculates your calorie and protein targets from your height, weight, activity and goal, then builds daily meal plans from foods you eat, within a daily budget you set. Allergies and dislikes are excluded.',
    shot: { src: `${import.meta.env.BASE_URL}screenshots/diet-planner.png`, alt: 'Diet Planner page with a day of meals' }
  },
  {
    title: 'Workouts that respect your equipment and injuries',
    body: 'Training splits are generated for the gym, home or bodyweight only. Exercises that load an injured knee, back or shoulder are swapped for safer alternatives, and you can substitute any exercise in one click.',
    shot: { src: `${import.meta.env.BASE_URL}screenshots/workouts.png`, alt: 'Workouts page showing today’s session' }
  },
  {
    title: 'Log meals by photo or by description',
    body: 'Photograph a plate or type what you ate, for example "2 roti, dal and 3 eggs". REPP estimates calories, protein, carbs and fats and shows how the meal fits the rest of your day before you save it.',
    shot: { src: `${import.meta.env.BASE_URL}screenshots/log-meal.png`, alt: 'Log & Scan Meal page after a photo scan' }
  },
  {
    title: 'A weekly plan that adjusts to your results',
    body: 'Each week REPP reviews your logged weight, waist, meals, workouts and check-in answers. Calorie targets only change when several weeks of weigh-ins show a clear trend, and every change comes with the reason.',
    shot: { src: `${import.meta.env.BASE_URL}screenshots/adaptive-plan.png`, alt: 'Adaptive Plan page with recommendations' }
  }
];

const MORE_FEATURES = [
  'Progress tracking with weekly, monthly and six-month reports you can save as PDF.',
  'BodyVision: optional progress photos with an AI estimate of body-fat range, stored privately.',
  'Ask REPP: a chat coach that answers using your own targets, meals and workouts.',
  'A weekly reminder to log your measurements, so trends stay accurate.'
];

const STEPS = [
  { title: 'Answer the onboarding questions', body: 'Body measurements, activity, goal, diet preference, budget, equipment and any injuries. It takes about five minutes.' },
  { title: 'Receive your targets and plans', body: 'REPP sets daily calorie, protein and water targets and generates a diet plan and a workout split.' },
  { title: 'Log what you do each day', body: 'Tick off planned meals or log your own, record workouts, and weigh in once a week.' },
  { title: 'Review the weekly plan', body: 'Accept or reject each recommendation. Nothing changes until you approve it.' }
];

export default function LandingPage({ onStartJourney, onExploreApp }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleStart = () => {
    if (onStartJourney) return onStartJourney();
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  // Secondary hero action for visitors: scroll down to see what REPP offers before signing up.
  const handleExplore = () => {
    if (onExploreApp) return onExploreApp();
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-page text-body">
      <SiteHeader />

      <main>
        {/* Hero: narrow text column, wide screenshot pushed to the right edge */}
        <section className="border-b border-line overflow-hidden">
          <div className="max-w-[1140px] mx-auto px-6 pt-12 pb-16 md:pt-20 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Fitness and nutrition coaching</p>
              <h1 className="mt-4 text-3xl md:text-4xl text-ink">
                Diet and training plans that adjust to the results you log.
              </h1>
              <p className="mt-6 text-base text-body max-w-prose">
                REPP sets your calorie and protein targets, plans your meals and workouts, and reviews your progress every week.
                Each change it suggests is explained, and you decide whether to accept it.
              </p>
              {/* Signed-in visitors already have "Open dashboard" in the header, so no hero buttons for them. */}
              {!user && (
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button
                    onClick={handleStart}
                    className="px-6 py-3 bg-brand hover:bg-brand-hover text-on-brand text-base font-bold rounded-sm cursor-pointer"
                  >
                    Create an account
                  </button>
                  <button
                    onClick={handleExplore}
                    className="text-base font-bold text-ink underline underline-offset-4 decoration-line-strong hover:decoration-ink cursor-pointer"
                  >
                    See what REPP does
                  </button>
                </div>
              )}
              {!user && (
                <p className="mt-5 text-xs text-muted max-w-prose">
                  By creating an account you agree to the <Link to="/terms" className="underline underline-offset-2 hover:text-ink">Terms of Service</Link> and <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy Policy</Link>.
                </p>
              )}
            </div>
            <div className="lg:col-span-7 lg:-mr-24">
              <Screenshot src={`${import.meta.env.BASE_URL}screenshots/dashboard.png`} alt="REPP dashboard with calories, macros and today’s workout" />
            </div>
          </div>
        </section>

        {/* Features: one lead feature on a full-width band, the rest as a numbered ruled list */}
        <section id="features" className="scroll-mt-4">
          <div className="max-w-[1140px] mx-auto px-6 pt-16 md:pt-24">
            <h2 className="text-3xl text-ink max-w-2xl">What REPP does</h2>
            <p className="mt-3 text-base text-body max-w-prose">
              Four parts work together: nutrition, training, daily logging and a weekly review.
            </p>
          </div>

          <div className="mt-10 md:mt-14 bg-subtle border-y border-line">
            <div className="max-w-[1140px] mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4">
                <p className="font-display text-2xl text-muted">01</p>
                <h3 className="mt-2 text-xl font-bold text-ink">{FEATURE_ROWS[0].title}</h3>
                <p className="mt-3 text-base text-body max-w-prose">{FEATURE_ROWS[0].body}</p>
              </div>
              <div className="lg:col-span-8">
                <Screenshot {...FEATURE_ROWS[0].shot} />
              </div>
            </div>
          </div>

          <div className="max-w-[1140px] mx-auto px-6 pb-16 md:pb-24">
            <ol>
              {FEATURE_ROWS.slice(1).map((row, i) => (
                <li key={row.title} className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-10 md:py-12 border-b border-line">
                  <p className="md:col-span-1 font-display text-2xl text-muted">{String(i + 2).padStart(2, '0')}</p>
                  <div className="md:col-span-5">
                    <h3 className="text-xl font-bold text-ink">{row.title}</h3>
                    <p className="mt-3 text-base text-body max-w-prose">{row.body}</p>
                  </div>
                  <div className="md:col-span-6">
                    <Screenshot {...row.shot} />
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-6">
              <h3 className="md:col-span-3 text-lg font-bold text-ink">Also included</h3>
              <ul className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 text-sm text-body">
                {MORE_FEATURES.map(f => <li key={f} className="border-t border-line-strong pt-3">{f}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* How it works: dense ink band, steps side by side */}
        <section id="how-it-works" className="bg-ink scroll-mt-4">
          <div className="max-w-[1140px] mx-auto px-6 py-12 md:py-16">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
              <h2 className="text-2xl md:text-3xl text-on-brand">How it works</h2>
              <p className="text-sm text-[color:var(--color-line-strong)]">From sign-up to your first weekly review.</p>
            </div>
            <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              {STEPS.map((s, i) => (
                <li key={s.title} className="border-t border-[color:var(--color-body)] pt-5">
                  <span className="font-display text-3xl text-on-brand">{i + 1}</span>
                  <h3 className="mt-3 text-base font-bold text-on-brand">{s.title}</h3>
                  <p className="mt-2 text-sm text-[color:var(--color-line-strong)]">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Privacy and safety: offset single column with generous space */}
        <section id="privacy" className="border-b border-line scroll-mt-4">
          <div className="max-w-[1140px] mx-auto px-6 py-16 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-start-4 lg:col-span-7 space-y-6 text-base text-body">
              <h2 className="text-3xl text-ink">Privacy and safety</h2>
              <p className="max-w-prose">
                Progress photos are stored privately and can only be viewed while you are signed in to your own account.
                They are analysed by an AI model only to estimate your body-fat range, and your data is never sold or used for advertising.
              </p>
              <ul className="list-disc pl-5 space-y-2 max-w-prose">
                <li>Delete all progress photos, or your whole account, at any time from Profile and Privacy.</li>
                <li>Download a complete copy of your data as JSON, or a readable summary as PDF.</li>
                <li>Sign in with email and password, or with your Google account.</li>
              </ul>
              <div className="border-l-2 border-ink pl-5 py-1 max-w-prose">
                <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-ink">Medical disclaimer</h3>
                <p className="mt-2 text-sm text-body">
                  REPP gives general fitness and nutrition guidance. It is not a medical service and does not diagnose or treat conditions.
                  Speak to a doctor before making major changes to your diet or exercise.
                </p>
              </div>
              <p className="text-sm">
                Read the <Link to="/privacy" className="text-brand underline underline-offset-4">Privacy Policy</Link> and <Link to="/terms" className="text-brand underline underline-offset-4">Terms of Service</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* Call to action: compact, left-aligned (signed-out visitors only) */}
        {!user && (
        <section>
          <div className="max-w-[1140px] mx-auto px-6 py-10 md:py-14 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="max-w-prose">
              <h2 className="text-2xl text-ink">Set up your plan</h2>
              <p className="mt-2 text-base text-body">Create an account, answer the onboarding questions, and your first diet and workout plan is ready.</p>
            </div>
            <button
              onClick={handleStart}
              className="self-start md:self-auto px-6 py-3 bg-brand hover:bg-brand-hover text-on-brand text-base font-bold rounded-sm cursor-pointer whitespace-nowrap"
            >
              {user ? 'Open dashboard' : 'Create an account'}
            </button>
          </div>
        </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
