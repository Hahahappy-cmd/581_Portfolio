import {sitePath} from '../paths';
import {EvidenceImage} from '../components/EvidenceImage';

const evidence = (page: number) => sitePath(`/assets/toast-conductor/process-${page}.jpg`);

export function ToastConductor() {
  return <>
    <div className="case-breadcrumb">
      <a href={sitePath('/#projects')}>← Back to projects</a>
      <span>GROUP PROJECT 3 / TOAST CONDUCTOR</span>
    </div>

    <section className="section case-intro" id="case-study">
      <p className="eyebrow">THE CASE STUDY / TOAST CONDUCTOR</p>
      <div className="split">
        <h2>A shared moment<br />at the table.</h2>
        <div>
          <p className="large">How can an ordinary object help people raise their glasses together without interrupting the meal?</p>
          <p>Toast Conductor augments coasters and a table centrepiece with light, sound, and a small shared display. The concept is for two to four people: start a toast, raise glasses, see the group’s progress, and celebrate when everyone taking part is ready.</p>
          <p>Our current build is an Arduino breadboard prototype. Buttons stand in for glasses on coasters, while LEDs, an LCD, a buzzer, and an ultrasonic sensor demonstrate the interaction. The separate coaster bodies and centrepiece housing are still planned.</p>
          <div className="actions">
            <a className="button" href="#demonstration">Watch the demonstration ↓</a>
            <a className="text-link" href={sitePath('/assets/toast-conductor/write-up.pdf')}>Read the group write-up ↗</a>
          </div>
        </div>
      </div>
      <dl className="facts">
        <div><dt>CONTEXT</dt><dd>CPSC 581 · Group Project 3<br />Augmented Eating Experience</dd></div>
        <div><dt>TEAM</dt><dd>Hardik Mehta · Shashwat Tank<br />Happy Prajapati · Jawad Naheen Shamim</dd></div>
        <div><dt>MY CONTRIBUTION</dt><dd>Arduino model assembly<br />Demonstration video</dd></div>
      </dl>
      <figure className="case-final">
        <a href={sitePath('/assets/toast-conductor/poster.jpg')} target="_blank" rel="noopener">
          <img src={sitePath('/assets/toast-conductor/poster.jpg')} alt="Toast Conductor breadboard prototype with the UNO board, wired buttons, lit LEDs, LCD showing CLINK, and an ultrasonic sensor" width="1600" height="901" />
        </a>
        <figcaption className="caption">Actual prototype photo from the group write-up, p. 15. This is the electronic breadboard build, not finished coaster housings.</figcaption>
      </figure>
    </section>

    <section className="section" id="process">
      <div className="section-heading reveal">
        <p className="eyebrow">02 / THE DESIGN PROCESS</p>
        <h2>From mealtime ideas<br />to a working prototype.</h2>
        <p>The group explored different eating experiences before choosing a short, shared toast. The sketches and photos below document the team’s process; they are not presented as my individual drawings.</p>
      </div>
      <div className="process-grid toast-process">
        <article className="process-step reveal">
          <span className="step">01 / EXPLORE AND COMPARE</span>
          <h3>Start with the meal.</h3>
          <p>The group brainstormed seven concepts, including a last-piece plate, a slowly opening centrepiece flower, and coasters for a shared toast. We compared when each idea would matter, how clearly it involved the group, and what could be prototyped with the UNO kit. Toast Conductor offered a visible beginning and end using familiar inputs and outputs.</p>
          <EvidenceImage src={evidence(3)} alt="Group write-up page 3 with thumbnail sketches of a last-piece plate, flower, teapot, and Toast Conductor" />
          <p className="caption">Group evidence · Early concept sketches, write-up p. 3.</p>
        </article>
        <article className="process-step reveal">
          <span className="step">02 / MAP THE INTERACTION</span>
          <h3>Give each cue a purpose.</h3>
          <p>A before, during, and after map helped define when feedback was useful. A shared display asks for a toast, lights show progress as glasses rise, and sound and LEDs mark completion. Table and interaction sketches explored four coaster places around one centrepiece.</p>
          <p>Scenario walkthroughs considered normal sips, a late participant, and an unfinished toast. One lift alone is treated as a sip; the planned rules allow a spontaneous start when two glasses rise within 1.5 seconds and stop waiting after 20 seconds.</p>
          <EvidenceImage src={evidence(5)} alt="Group write-up page 5 showing the table layout, button under a coaster, TOAST button, LCD prompt, and progress meter sketches" />
          <p className="caption">Group evidence · Layout and interaction sequence, write-up p. 5.</p>
        </article>
        <article className="process-step reveal">
          <span className="step">03 / SIMPLIFY THE BUILD</span>
          <h3>Keep the parts that help the toast.</h3>
          <p>Buttons replaced the proposed light sensors because a clear glass and changing room light could make sensing uncertain. A physical TOAST button replaced an IR remote after a timing conflict with the buzzer. A 74HC595 shift register let eight LEDs use three signal pins.</p>
          <p>The team removed a moving “absent friend” glass to reduce mechanical and power complexity. A soft blinking light and short chime replaced the idea of a loud reminder, with the aim of inviting the last person rather than calling them out.</p>
          <EvidenceImage src={evidence(8)} alt="Group write-up page 8 comparing light sensing with buttons, remote with TOAST button, loud alarm with soft lights, and removing a servo" />
          <p className="caption">Group evidence · Design trade-offs, write-up p. 8. These comparisons do not imply every rejected option was built.</p>
        </article>
        <article className="process-step reveal">
          <span className="step">04 / BUILD THE INTERACTION STATES</span>
          <h3>Make the sequence visible.</h3>
          <p>The breadboard combines an Elegoo UNO R3, five tactile buttons, eight LEDs, a 16-by-2 LCD, a passive buzzer, and an HC-SR04 sensor. Finger presses represent glasses resting on coasters; releasing a button represents lifting a glass.</p>
          <p>The report’s photos show progress messages, waiting for one more glass, “CHEERS!”, and “CLINK!”. These are different states of the same build, not separate physical versions. The ultrasonic sensor detects movement above the centre for the finishing effect.</p>
          <EvidenceImage src={evidence(12)} alt="Group write-up page 12 with photographs of the actual breadboard showing a toast count and the CHEERS LCD state" />
          <p className="caption">Group evidence · Working breadboard states, write-up p. 12.</p>
        </article>
      </div>
      <div className="insight reveal">
        <span>THE DESIGN PRIORITY</span>
        <p>Invite everyone into the moment.<br />Leave ordinary drinking alone.</p>
      </div>
      <div className="limitations">
        <h3>What the prototype shows, and what comes next</h3>
        <p>The scenario walkthrough was a paper-based evaluation, not a user test. The photos show functioning LCD and LED states, but do not establish sensor accuracy, reliability with real glasses, or how the cues feel during a meal.</p>
        <p>The next steps are to build coaster housings, check different cup weights and button forces, and mount the electronics in a centrepiece away from food and drinks. A small table test should check whether the last participant feels rushed. The four-place limit, narrow ultrasonic sensing angle, and 60-second seat memory also need to be considered; the memory can keep counting someone who has stepped away.</p>
      </div>
    </section>

    <section className="section" id="contributions">
      <div className="section-heading reveal">
        <p className="eyebrow">03 / MY INDIVIDUAL CONTRIBUTION</p>
        <h2>My part in<br />Toast Conductor.</h2>
        <p>I helped put the Arduino model together and created the demonstration video. The design process and prototype photos above describe the group’s work.</p>
      </div>
      <div className="contribution-grid contribution-pair">
        <article>
          <span className="step">01 / PHYSICAL PROTOTYPING</span>
          <h3>Putting the Arduino model together</h3>
          <p>I contributed to assembling the physical Arduino prototype. This helped turn the planned interaction into a model that could show the buttons, display, lights, and sound working together. The result was a breadboard demonstration of the experience rather than a finished set of coasters.</p>
        </article>
        <article>
          <span className="step">02 / COMMUNICATION</span>
          <h3>Demonstrating the experience</h3>
          <p>I created the demonstration video to show how the prototype responds as the inputs change. It provides a way to see the sequence of feedback in use, alongside the still photos in the write-up.</p>
        </article>
      </div>
      <div className="video-section reveal" id="demonstration">
        <div className="video-heading"><div><p className="eyebrow">INDIVIDUAL CONTRIBUTION / COMMUNICATION</p><h3>Project Demonstration Video</h3></div></div>
        <p>I prepared this video to communicate the physical prototype and its toast interaction.</p>
        <div className="video-wrap">
          <video controls preload="none" playsInline poster={sitePath('/assets/toast-conductor/poster.jpg')} aria-label="Toast Conductor project demonstration created by Happy Prajapati">
            <source src={sitePath('/assets/toast-conductor/demonstration.mp4')} type="video/mp4" />
            Your browser does not support embedded video. <a href={sitePath('/assets/toast-conductor/demonstration.mp4')}>Download the demonstration</a>.
          </video>
          <button className="video-play" type="button" aria-label="Play project demonstration"><span aria-hidden="true">▶</span><span>Play demonstration</span></button>
        </div>
        <a className="video-fallback" href={sitePath('/assets/toast-conductor/demonstration.mp4')}>Open video directly ↗</a>
      </div>
    </section>

    <section className="section reflection" id="reflection">
      <p className="eyebrow">04 / REFLECTION · DRAFT</p>
      <div className="split">
        <h2>From an idea<br />to something physical.</h2>
        <div>
          <p className="large">A working response is one part of the experience.</p>
          <div id="reflection-draft">
            <p>Helping put the Arduino model together made the connection between the interaction and the physical parts more concrete for me. A simple idea like noticing a raised glass still needs a dependable input and feedback that people can understand.</p>
            <p>The breadboard could show the sequence, but it also made the limits of the prototype clear. A finger pressing a button is different from a real glass resting on a coaster. I would want to check that difference before treating the design as ready for a meal.</p>
            <p>Creating the demonstration video helped me think about how to show cause and effect. Showing the input and the device’s response together made it easier to explain what the prototype does and what is still planned.</p>
          </div>
          <p className="caption">Draft reflection for review and editing.</p>
        </div>
      </div>
      <div className="philosophy">
        <p className="eyebrow">EMERGING DESIGN PHILOSOPHY · DRAFT</p>
        <h3>Consider the setting as well as the response.</h3>
        <p>Toast Conductor brought the interaction into a social setting. A cue can be clear and still feel uncomfortable if it draws attention to the last person. I want to consider how feedback fits people’s routines, alongside whether the technology responds correctly.</p>
      </div>
    </section>
  </>;
}
