const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const values = [
  {
    title: 'Chosen with care',
    body: 'Every piece in the nest is picked for softness, safety and the way it feels in real, everyday use.',
  },
  {
    title: 'Gentle on the little ones',
    body: 'We lean towards natural fabrics and simple, rounded shapes that sit kindly against new skin.',
  },
  {
    title: 'Made to be loved',
    body: 'From first swaddle to first steps, these are the small things that grow into big memories.',
  },
]

/** "#story": warm brand-story band. No invented history or claims. */
export function initStory() {
  const section = document.getElementById('story')
  if (!section) return

  section.innerHTML = `
    <div class="container story__inner">
      <div class="story__visual" data-reveal="mask">
        <div class="story__frame">
          <img alt="A warm, softly lit moment at home with a parent and baby" draggable="false"
            data-ph="blossom" data-ph-tone="sage" data-ph-label="Lifestyle photo placeholder" />
        </div>
        <span class="blob blob--butter blob--soft story__blob" aria-hidden="true"></span>
      </div>
      <div class="story__copy">
        <p class="eyebrow" data-reveal="fade">Our story</p>
        <h2 class="story__title em-script" id="story-title" data-reveal>Little moments <em>matter</em>.</h2>
        <p class="lead" data-reveal data-reveal-delay="0.05">
          Little Nest began with a simple idea: that the everyday moments of caring for a baby — the morning cuddle,
          the warm bath, the first wobbly steps — deserve to feel just a little more special.
        </p>
        <ul class="story__values" role="list" data-reveal-group data-reveal-stagger="0.08">
          ${values
            .map(
              (v) => `
            <li class="story__value">
              <span class="story__value-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
              <span>
                <strong class="story__value-title">${escape(v.title)}</strong>
                <span class="story__value-body">${escape(v.body)}</span>
              </span>
            </li>`,
            )
            .join('')}
        </ul>
      </div>
    </div>`
  section.setAttribute('aria-labelledby', 'story-title')
  section.removeAttribute('aria-label')
}
