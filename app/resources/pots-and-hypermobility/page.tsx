import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import PageHeroSection from "@/components/shared/PageHeroSection";
import { patientGuidePath } from "@/config/site";

const title = "POTS and Hypermobility Patient Guide";
const description =
  "Compression gear, TENS, Tampa Bay clinicians, the Muldowney Protocol, and five lab topics to discuss with your doctor.";
const url = `https://www.tampamotion.com${patientGuidePath}`;

export const metadata: Metadata = {
  title: `${title} | Tampa Motion`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Tampa Motion" },
};

const providers = [
  {
    name: "Liyu Liu, DO",
    specialty: "Family medicine and primary care",
    location: "Tampa",
    href: "https://physicalmedicine-clinic.com/meet-our-team/",
  },
  {
    name: "Claudio Osorio, MD",
    specialty: "Neurology",
    location: "Tampa",
    href: "https://www.naecenter.com/neurologist/",
  },
  {
    name: "Elizabeth “Beth” Knighton, OD",
    specialty: "Optometry at Bright Eyes Family Vision Care",
    location: "Westchase, Tampa",
    href: "https://www.brighteyestampa.com/about-2/our-eye-doctors.html",
  },
  {
    name: "Poorvi K. Desai, MD",
    specialty: "Hematology and medical oncology",
    location: "St. Petersburg",
    href: "https://www.optum.com/en/care/providers/fl/poorvi-desai-md-1144614207.html",
  },
];

const sources = [
  {
    title: "POTS / Hypermobility related gear and education",
    detail:
      "TENS demonstration transcript and questions about laboratory testing.",
    section: "equipment",
  },
  {
    title: "Supacore compression leggings",
    detail: "Supacore. Women’s compression leggings.",
    url: "https://supacore.com/en-us/collections/womens-leggings",
    section: "equipment",
  },
  {
    title: "TENS (transcutaneous electrical nerve stimulation)",
    detail: "NHS guidance on pain relief and when to avoid TENS.",
    url: "https://www.nhs.uk/tests-and-treatments/transcutaneous-electrical-nerve-stimulation-tens/",
    section: "equipment",
  },
  {
    title: "When Your Body Needs More Care",
    detail: "Maggie Buckley. EDS Connective.",
    url: "https://edsconnective.com/when-your-body-needs-more-care",
    section: "symptoms",
  },
  {
    title:
      "Emerging 2026 Research Is Pointing to a New Root Cause of hEDS Symptoms",
    detail: "Fascial. Commercial health article.",
    url: "https://tryfascial.com/pages/emerging-2026-research-is-pointing-to-a-new-root-cause-of-heds-symptoms",
    section: "symptoms",
  },
  {
    title: "hEDS & HSD Research: The Search for Causes and Diagnostic Tests",
    detail:
      "The Ehlers-Danlos Society. Background on what is known about the cause of hEDS.",
    url: "https://www.ehlers-danlos.com/heds-hsd-research/",
    section: "symptoms",
  },
  {
    title: "The Road to 2026",
    detail:
      "The Ehlers-Danlos Society. Official classification publications and release timeline.",
    url: "https://www.ehlers-danlos.com/road-to-2026/",
    section: "further-reading",
  },
  {
    title: "The Muldowney Protocol (PDF)",
    detail:
      "Kevin Muldowney, MSPT. EDS Global Learning Conference, Nashville, 2019.",
    url: "https://www.ehlers-danlos.com/wp-content/uploads/2022/12/Muldowney-The-Muldowney-Protocol-2019s.pdf",
    section: "movement",
  },
  {
    title:
      "Diagnosis and management of postural orthostatic tachycardia syndrome",
    detail:
      "Satish R. Raj, Artur Fedorowski, and Robert S. Sheldon. CMAJ, 2022, volume 194, pages E378–E385.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8920526/",
    section: "doctor-visit",
  },
  {
    title:
      "Compression Garment Reduces Orthostatic Tachycardia and Symptoms in Patients With Postural Orthostatic Tachycardia Syndrome",
    detail:
      "Kate M. Bourne and colleagues. Journal of the American College of Cardiology, 2021.",
    url: "https://pubmed.ncbi.nlm.nih.gov/33478652/",
    section: "equipment",
  },
  {
    title: "Postural Orthostatic Tachycardia Syndrome (POTS)",
    detail: "Johns Hopkins Medicine.",
    url: "https://www.hopkinsmedicine.org/health/conditions-and-diseases/postural-orthostatic-tachycardia-syndrome-pots",
    section: "doctor-visit",
  },
  {
    title: "Physical Therapy",
    detail: "The Ehlers-Danlos Society.",
    url: "https://www.ehlers-danlos.com/physical-therapy/",
    section: "movement",
  },
  {
    title: "C-Peptide Test",
    detail: "MedlinePlus, U.S. National Library of Medicine.",
    url: "https://medlineplus.gov/lab-tests/c-peptide-test/",
    section: "doctor-visit",
  },
  {
    title:
      "Hormonal treatment isolated versus hormonal treatment associated with electrotherapy for pelvic pain control in deep endometriosis",
    detail:
      "Ticiana A. A. Mira and colleagues. European Journal of Obstetrics & Gynecology and Reproductive Biology, 2020, pages 134–141.",
    url: "https://pubmed.ncbi.nlm.nih.gov/33129015/",
    section: "equipment",
  },
  {
    title: "Dr Grace DPT",
    detail:
      "Facebook profile. Pelvic floor physical therapy and hypermobility.",
    url: "https://www.facebook.com/people/Drgracedpt/61586018049272/",
    section: "symptoms",
  },
];

function Citation({ number }: { number: number }) {
  return (
    <sup className="ml-0.5">
      <a
        aria-label={`Source ${number}: ${sources[number - 1].title}`}
        href={`#source-${number}`}
      >
        [{number}]
      </a>
    </sup>
  );
}

const sections = [
  {
    id: "equipment",
    title: "POTS and hypermobility gear",
    body: (
      <>
        <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_13rem]">
          <div className="space-y-4">
            <p>
              <strong>Choosing compression clothing.</strong> In a study of 30
              adults with POTS, participants had fewer symptoms during a
              10-minute tilt test when compression covered both the abdomen and
              legs. This combination helped more during the test than lower-leg
              compression alone. Ask your clinician what coverage you need and
              how to check the fit.
              <Citation number={10} />
            </p>
            <p>
              <a href={sources[1].url}>Supacore compression leggings</a> are one
              example of a commercial garment.
              <Citation number={2} />
            </p>
            <p>
              <strong>Sacro wedge.</strong> If sitting brings on pain near the
              back of your pelvis, bring a photo of the wedge to your therapist
              so you can discuss its shape and how you would use it.
            </p>
          </div>
          <figure className="mx-auto w-full max-w-xs">
            <Image
              alt="Compression stockings laid out side by side in several lengths and colors"
              className="h-auto w-full rounded-md"
              height={760}
              sizes="(min-width: 640px) 208px, (max-width: 352px) 90vw, 320px"
              src="/assets/patient-guide/compression-stockings.webp"
              width={921}
            />
            <figcaption className="mt-2 text-xs leading-relaxed text-slate-600">
              Medical compression stockings.{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Medizinische_Kompressionsstr%C3%BCmpfe.jpg">
                Photo by Enter
              </a>{" "}
              ·{" "}
              <a href="https://creativecommons.org/licenses/by-sa/3.0/">
                CC BY-SA 3.0
              </a>
              . Resized.
            </figcaption>
          </figure>
        </div>
        <h3 className="text-xl font-bold">
          Using a wireless TENS unit for pelvic pain
        </h3>
        <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_12rem]">
          <div className="space-y-4">
            <p>
              A TENS unit sends electrical pulses through adhesive pads on the
              skin. A wireless unit can be worn discreetly during the day. In a
              trial of patients with deep endometriosis who were already taking
              hormone treatment, those who added TENS reported less pelvic pain.
              <Citation number={14} /> If bowel or bladder symptoms are your
              main concern, describe them to your pelvic-health clinician so you
              can discuss which treatment fits.
              <Citation number={1} />
            </p>
            <p>
              <strong>
                Three pad placements to discuss with your therapist
              </strong>
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                <strong>Tibial nerve at the ankle.</strong> One pad sits just
                below the inner ankle bone and a second about four finger-widths
                above it. The aim is a comfortable tingling sensation without a
                muscle contraction.
              </li>
              <li>
                <strong>Sacrum.</strong> The pads sit on either side of the base
                of the spine, just above the buttocks.
              </li>
              <li>
                <strong>Lower abdomen.</strong> For painful periods or
                endometriosis, ask your therapist about placing the pads just
                inside the front hip bones.
              </li>
            </ol>
          </div>
          <figure>
            <Image
              alt="A portable TENS unit with leads and four adhesive electrode pads"
              className="w-full max-w-xs rounded-md"
              height={540}
              sizes="(min-width: 640px) 192px, (max-width: 352px) 90vw, 320px"
              src="/assets/patient-guide/tens-unit.webp"
              width={720}
            />
            <figcaption className="mt-2 text-xs leading-relaxed text-slate-600">
              Wired TENS unit and pads.{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Tens.jpg">
                Photo by Yeza
              </a>{" "}
              ·{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
              . Resized.
            </figcaption>
          </figure>
        </div>
        <p>
          Your pelvic-health clinician can show you where to place the pads and
          how to adjust the intensity. Use the pads on intact skin where you can
          feel the tingling. If the skin becomes sore or itchy, turn the unit
          off and remove the pads. The NHS advises against using TENS with a
          pacemaker or epilepsy. If you’re pregnant, speak with your doctor or
          midwife before use.
          <Citation number={3} />
        </p>
        <p>
          <Link href="/services/pelvic-floor-strengthening">
            Pelvic floor therapy at Tampa Motion
          </Link>
        </p>
      </>
    ),
  },
  {
    id: "symptoms",
    title: "POTS education on Facebook and further reading",
    body: (
      <>
        <ul>
          <li>
            <a href={sources[14].url}>Dr Grace DPT</a> is a pelvic floor
            physical therapist who lives with hypermobile Ehlers-Danlos syndrome
            (hEDS). She shares videos about hypermobility and pelvic health on
            Facebook and <a href="https://www.tiktok.com/@drgracedpt">TikTok</a>
            .
            <Citation number={15} />
          </li>
          <li>
            <a href="https://www.facebook.com/consciousconnectionsot">
              Conscious Connections OT
            </a>
            . Occupational therapist Jesse Miller founded Conscious Connections
            OT and contributed to the guide below.
            <Citation number={4} />
          </li>
          <li>
            <a href={sources[3].url}>
              <cite>When Your Body Needs More Care</cite>
            </a>
            , an EDS and hypermobility guide by Maggie Buckley.
            <Citation number={4} />
          </li>
        </ul>
        <h3 className="text-xl font-bold">Why can hypermobile joints hurt?</h3>
        <p>
          In hypermobile Ehlers-Danlos syndrome (hEDS), a joint can move farther
          than you can comfortably control. A joint that gives way or repeatedly
          slips out of place can become painful. A physical therapist can help
          you practice controlling the movement and strengthen the muscles
          around that joint.
          <Citation number={12} />
        </p>
        <p>
          Researchers are still studying what causes hEDS.
          <Citation number={6} /> One commercial article proposes that changes
          in fascia, the tissue surrounding muscles and other structures,
          contribute to pain, fatigue, and brain fog. That explanation remains a
          hypothesis.
          <Citation number={5} />
        </p>
      </>
    ),
  },
  {
    id: "tampa-care",
    title: "Tampa Bay doctors to ask about EDS care",
    body: (
      <>
        <p>
          When scheduling, ask whether the clinician sees patients with your
          specific EDS concerns.
        </p>
        <ul className="grid gap-x-6 sm:grid-cols-2 list-none pl-0">
          {providers.map(({ name, specialty, location, href }) => (
            <li key={name} className="border-t border-slate-200 py-3">
              <a href={href}>{name}</a>
              <p>{specialty}</p>
              <p className="text-sm text-slate-600">{location}</p>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "further-reading",
    title: "New EDS classification information",
    body: (
      <p>
        The first part of the updated EDS classification was published on
        December 2, 2026. The Ehlers-Danlos Society’s{" "}
        <a href={sources[6].url}>Road to 2026</a> page links to the publications
        and gives the timeline for the updated hEDS and hypermobility spectrum
        disorder diagnostic criteria, expected in March or April 2027.
        <Citation number={7} />
      </p>
    ),
  },
  {
    id: "movement",
    title: "Exercise and the Muldowney Protocol",
    body: (
      <>
        <p>
          The <a href={sources[7].url}>Muldowney Protocol (PDF)</a> describes a
          physical therapy approach to strengthening the muscles that support
          hypermobile joints.
          <Citation number={8} />
        </p>
        <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_13rem]">
          <div className="space-y-4">
            <p>
              <strong>Start with movement you can control.</strong> If a joint
              tends to lock or give way, ask your therapist to help you find a
              comfortable range. Begin with light resistance and a short
              session. Tell your therapist how you felt later that day and the
              next morning before deciding what to increase.
              <Citation number={12} />
            </p>
            <p>
              <strong>If standing makes you lightheaded,</strong> ask about
              pedaling in a supported seated or reclined position. A therapist
              can help you choose a setup that keeps your hips and knees
              comfortable while you build endurance.
              <Citation number={11} />
            </p>
          </div>
          <figure className="mx-auto w-full max-w-xs">
            <Image
              alt="A compact floor pedal exerciser with two foot straps and a resistance dial"
              className="h-auto w-full rounded-md"
              height={686}
              sizes="(min-width: 640px) 208px, (max-width: 352px) 90vw, 320px"
              src="/assets/patient-guide/seated-pedals.webp"
              width={1000}
            />
            <figcaption className="mt-2 text-xs leading-relaxed text-slate-600">
              Pedal exerciser for seated cycling.{" "}
              <a href="https://commons.wikimedia.org/wiki/File:DeskCycle_Under_Desk_Bike.jpg">
                Photo by Deskcycle
              </a>{" "}
              ·{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
              . Resized.
            </figcaption>
          </figure>
        </div>
        <ul>
          <li>
            <strong>SI joint stability.</strong> The SI joints connect the spine
            to the pelvis. Ask your therapist to show you a hip or core exercise
            suited to the way your pelvis moves.
          </li>
          <li>
            <strong>Scoliosis.</strong> If you have a spinal curve, ask which
            positions work for you and how to adapt the exercise.
          </li>
          <li>
            <strong>Time-based endurance.</strong> Ask how long to hold a
            movement comfortably and when to increase that time. Your therapist
            can help you choose a starting point.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "doctor-visit",
    title: "POTS: 5 labs to discuss with your doctor",
    body: (
      <>
        <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_10rem]">
          <div className="space-y-4">
            <p>
              With postural orthostatic tachycardia syndrome (POTS), your heart
              rate rises and stays elevated when you stand. You may feel
              lightheaded in the shower or while waiting in line and feel better
              when you sit or lie down. Tell your doctor how long you were
              upright, what you felt, and how quickly it eased.
              <Citation number={11} />
            </p>
            <p>
              Your clinician may measure your pulse and blood pressure while you
              lie down and at intervals during 10 minutes of standing. Blood
              tests help look for other explanations, such as anemia. Common
              initial tests include hemoglobin, ferritin, electrolytes, kidney
              function, TSH, and morning cortisol. Vitamin D, insulin,
              C-peptide, and extra thyroid tests depend on your symptoms and
              history.
              <Citation number={9} />
            </p>
          </div>
          <figure>
            <Image
              alt="Blood-pressure cuff wrapped around an upper arm"
              className="w-full max-w-[200px] rounded-md"
              height={720}
              sizes="(min-width: 640px) 160px, 200px"
              src="/assets/patient-guide/blood-pressure.webp"
              width={481}
            />
            <figcaption className="mt-2 text-xs leading-relaxed text-slate-600">
              <a href="https://commons.wikimedia.org/wiki/File:Digital_blood_pressure_monitor_strap_on_woman_s_arm.jpg">
                Photo by Nenad Stojković (Shixart1985)
              </a>{" "}
              ·{" "}
              <a href="https://creativecommons.org/licenses/by/2.0/">
                CC BY 2.0
              </a>
              . Resized.
            </figcaption>
          </figure>
        </div>
        <ol className="list-decimal space-y-3 pl-6">
          <li>
            <strong>Iron panel.</strong> A blood count measures hemoglobin.
            Ferritin reflects iron stores. Ask whether to check serum iron,
            total iron-binding capacity (TIBC), iron saturation, and ferritin.
          </li>
          <li>
            <strong>Vitamin D.</strong> Would my symptoms or risk factors give
            us a reason to check my vitamin D level?
          </li>
          <li>
            <strong>Cortisol.</strong> Would a morning cortisol test help
            evaluate my symptoms? If it is low, should I see an endocrinologist?
          </li>
          <li>
            <strong>Insulin and C-peptide.</strong> If I feel worse after
            carbohydrate-heavy meals, what should we evaluate? Would glucose,
            insulin, or C-peptide testing be helpful in my case? C-peptide shows
            how much insulin your pancreas makes. One reason to measure it is to
            investigate unexplained low blood sugar.
            <Citation number={13} />
          </li>
          <li>
            <strong>Thyroid.</strong> Could a thyroid problem contribute to my
            fatigue? Should we start with TSH? Would free or total T3 or T4,
            thyroid peroxidase (TPO) antibodies, or thyroglobulin antibodies add
            useful information?
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "sources",
    title: "Sources",
    body: (
      <ol className="list-decimal space-y-3 pl-6 text-base">
        {sources.map(({ title, detail, url, section }, index) => (
          <li
            key={title}
            className="scroll-mt-28"
            id={`source-${index + 1}`}
            tabIndex={-1}
          >
            {url ? <a href={url}>{title}</a> : <strong>{title}</strong>}.{" "}
            {detail}{" "}
            <a
              aria-label={`Return to the guide section citing ${title}`}
              href={`#${section}`}
            >
              Back to section
            </a>
          </li>
        ))}
      </ol>
    ),
  },
];

export default function PatientGuide() {
  return (
    <main className="bg-white text-slate-900">
      <PageHeroSection description={description} title={title} />
      <div className="container grid items-start gap-10 py-10 md:py-16 lg:grid-cols-[15rem_minmax(0,46rem)] lg:justify-center lg:gap-12">
        <nav
          aria-label="On this page"
          className="rounded-lg bg-teal-50 p-5 lg:sticky lg:top-28"
        >
          <p className="mb-2 font-bold text-teal-950">On this page</p>
          <ul>
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a
                  className="block py-2 text-teal-900 underline-offset-4 hover:underline focus-visible:underline"
                  href={`#${id}`}
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="min-w-0 space-y-10">
          {sections.map(({ id, title, body }) => (
            <section key={id} aria-labelledby={id}>
              {id === "sources" && (
                <Link
                  className="mb-8 inline-block scroll-mt-28 rounded-sm bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900"
                  href="/contact"
                  id="appointment"
                >
                  Make an appointment with Tampa Motion
                </Link>
              )}
              <h2
                className="mb-4 scroll-mt-28 text-2xl font-bold leading-tight text-teal-950 md:text-3xl"
                id={id}
                tabIndex={-1}
              >
                {title}
              </h2>
              <div className="space-y-4 text-base leading-relaxed md:text-lg [&_a]:text-teal-800 [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:bg-teal-50 [&_blockquote]:p-4 [&_ul:not(.grid)]:list-disc [&_ul:not(.grid)]:space-y-2 [&_ul:not(.grid)]:pl-6">
                {body}
              </div>
            </section>
          ))}
          <footer className="space-y-4 border-t border-slate-200 pt-6">
            <p className="text-sm text-slate-600">
              Sources checked{" "}
              <time dateTime="2026-12-02">December 2, 2026</time>.
            </p>
          </footer>
        </article>
      </div>
    </main>
  );
}
