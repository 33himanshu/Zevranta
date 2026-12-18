import Image from 'next/image';
import Link from 'next/link';
import {
  ChosenNextSection,
  TrackSelectionProvider,
  TrackTrySection,
} from '@/components/SalonInteractiveStory';
import { ChoiceRecordsSection } from '@/components/SearchableQuestions';
import { FORM_URL } from '@/data/zevranta';

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        {/* Piece 1: Salon Opening */}
        <section className="ts-salon">
          <nav className="menu" data-ts-menu aria-label="Primary navigation">
            <Link href="/" rel="home">
              Zevranta
            </Link>
            <a href="#proof">Reviews</a>
            <a href="#tracks">Tracks</a>
            <a href="#requirements">Eligibility</a>
            <Link href="/policy">Policy</Link>
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer" data-ts-keep>
              Apply
            </a>
          </nav>

          <h1 className="title">Human teams for AI review.</h1>

          <div className="context space-y-5">
            <p>
              Zevranta Technologies recruits, screens, and trains remote contributors across India
              for model evaluation, speech transcription, image review, and software QA.
            </p>
            <div>
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="ts-button">
                Open registration form
              </a>
            </div>
          </div>

          <div className="other">
            <Image
              src="/images/hero-studio.jpg"
              alt="Layered dark smoked glass and brushed aluminum blocks in studio light"
              width={1408}
              height={768}
              priority
            />
          </div>

          <div className="work">
            <Image
              src="/images/workflow-desk.jpg"
              alt="Contributor reviewing model evaluation criteria on a laptop at an oak desk"
              width={1200}
              height={800}
              priority
            />
          </div>
        </section>

        {/* Pieces 2-8: Taste Skill 2.6 Salon Sequence */}
        <TrackSelectionProvider>
          <div className="ts-flow">
            {/* Piece 2: Proof */}
            <section className="piece-2" id="proof">
              <div className="work border border-white/15 bg-[#181816] p-6 sm:p-10">
                <p className="text-[0.84rem] text-[#ABA69D]">
                  Sample evaluation brief — Response comparison
                </p>
                <div className="mt-5 grid grid-cols-1 gap-6 border-t border-white/10 pt-5 md:grid-cols-2">
                  <div>
                    <p className="text-[0.82rem] font-medium text-[#ABA69D]">Candidate output A</p>
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-[#CBC6BD]">
                      Confident tone, but invents a 2024 effective date that is absent from the
                      supplied policy document.
                    </p>
                  </div>
                  <div>
                    <p className="text-[0.82rem] font-medium text-[#F2EFE9]">Candidate output B</p>
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-[#F2EFE9]">
                      Quotes only the documented cutoff rules, flags the missing date explicitly,
                      and matches the requested three-line format.
                    </p>
                  </div>
                </div>
              </div>
              <h2 className="heading">What reviewers check on every response</h2>
            </section>

            {/* Piece 3: Clue */}
            <section className="piece-3" aria-label="Evaluation criteria">
              <div className="work border border-white/15 bg-[#181816] p-6 sm:p-9">
                <dl className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <div>
                    <dt className="text-[0.98rem] font-medium text-[#F2EFE9]">
                      Source verification
                    </dt>
                    <dd className="mt-2 text-[0.9rem] leading-relaxed text-[#ABA69D]">
                      Every date, number, and policy claim is checked against the provided source
                      rather than assumed from fluency.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.98rem] font-medium text-[#F2EFE9]">
                      Constraint matching
                    </dt>
                    <dd className="mt-2 text-[0.9rem] leading-relaxed text-[#ABA69D]">
                      Answers must follow word limits, tone guidelines, and required structure
                      without padding.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.98rem] font-medium text-[#F2EFE9]">
                      Written rationale
                    </dt>
                    <dd className="mt-2 text-[0.9rem] leading-relaxed text-[#ABA69D]">
                      Reviewers note the exact flaw or omission so engineering teams can fix
                      underlying failure modes.
                    </dd>
                  </div>
                </dl>
              </div>
              <p className="context">
                Every task follows written project rules before a batch moves into spot audits.
              </p>
            </section>

            {/* Piece 4: Try */}
            <TrackTrySection />

            {/* Piece 5: Difference */}
            <section className="piece-5" aria-label="Contributor cohorts">
              <div className="work border border-white/15 bg-[#181816] p-6 sm:p-8">
                <h3 className="text-[1.15rem] font-medium text-[#F2EFE9]">
                  Language and multimodal cohorts
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-[#CBC6BD]">
                  Built around fluent English, Hindi, Hinglish, Tamil, Telugu, Bengali, and Marathi
                  contributors handling response grading, audio recording, verbatim transcription,
                  and visual prompt checks.
                </p>
              </div>
              <p className="context">
                Language fluency and careful reading qualify contributors for evaluation and speech
                tracks.
              </p>

              <div className="other border border-white/15 bg-[#181816] p-6 sm:p-8">
                <h3 className="text-[1.15rem] font-medium text-[#F2EFE9]">
                  Technical and software cohorts
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-[#CBC6BD]">
                  Built around software developers and CS graduates auditing generated code
                  patches, writing failing edge-case checks, and reviewing technical reasoning.
                </p>
              </div>
              <p className="second">
                Practical coding experience qualifies contributors for debugging and engineering
                audits.
              </p>
            </section>

            {/* Piece 6: Limit */}
            <section className="piece-6" id="limit">
              <h2 className="heading">Where our role stops</h2>
              <p className="context">
                Zevranta recruits, screens, and helps applicants understand qualification rules.
                Account registration, government ID checks, tax forms, and project invitations
                happen directly between you and the platform.
              </p>
            </section>

            {/* Piece 7: Choice */}
            <ChoiceRecordsSection />

            {/* Piece 8: Next */}
            <ChosenNextSection />
          </div>
        </TrackSelectionProvider>
      </main>

      <footer className="border-t border-white/10 px-[clamp(1.25rem,4vw,5.5rem)] py-10 text-[0.88rem] text-[#ABA69D]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <span className="font-semibold text-[#F2EFE9]">Zevranta Technologies</span>
          <div className="flex flex-wrap gap-6">
            <a href="#proof" className="hover:text-[#F2EFE9]">
              Review standard
            </a>
            <a href="#tracks" className="hover:text-[#F2EFE9]">
              Work tracks
            </a>
            <a href="#requirements" className="hover:text-[#F2EFE9]">
              Requirements
            </a>
            <Link href="/policy" className="hover:text-[#F2EFE9]">
              Operations policy
            </Link>
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2EFE9]">
              Apply
            </a>
          </div>
        </div>
        <p className="mt-6 border-t border-white/10 pt-5 text-[0.8rem] text-[#9C978F]">
          Zevranta Technologies — Remote AI evaluation, annotation, transcription, and QA teams.
        </p>
      </footer>
    </>
  );
}
