/* How to Use: this app's own guide topics and tour steps. The offline topic comes from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Most screens need a case, so tours only use the Case screen and the navigation. They never load, open or clear a case. */
window.HOWTO_STRINGS = {
  offerLater: 'You can find it later under How to Use, at the bottom of every screen.',
  finText: 'To see it again, or to look up one feature, tap How to Use at the bottom of any screen.'
};
window.HOWTO = {
  app: 'Case Rehearsal',
  prefix: 'rehearse:v1:',
  shared: ['offline'],
  quick: ['case', 'cards', 'grill', 'present', 'display'],
  topics: [   // shared: true lists a topic under The basics
    {
      id: 'case', title: 'Open your case', summary: 'Start here, or try the demo case',
      body: [
        { steps: ['Tap **Case**.', 'Tap **Open case file** and choose your case file (it ends in .json).', 'When you are done with the case, come back here and tap **Clear case**.'] },
        'No file yet? Tap **Use demo case** to practise with a made-up patient. **Download the demo file** gives you a template to write your own.',
        'The other screens open once a case is loaded.',
        { note: 'Your case file is read on this device and kept only in this browser. It is never uploaded. Use initials or a pseudonym in the file, as your consultants require.' }
      ],
      tour: [
        { quick: true, at: '#/load', target: '[data-action="open-file"]', title: 'Open your case', text: 'Start here with your case file. It is read on this device only and never uploaded.' },
        { quick: true, at: '#/load', target: '[data-action="use-demo"]', title: 'Or try the demo', text: 'No file yet? This loads a made-up patient, so you can see how everything works.' }
      ]
    },
    {
      id: 'cards', title: 'Study with flashcards', summary: 'Questions you are likely to be asked',
      body: [
        'Tap **Cards**. Choose a category, or keep **All**.',
        { steps: ['Read the question and answer it out loud.', 'Tap **Show answer**.', 'Mark it **Got it** or **Review again**. Cards you marked for review come back first.'] },
        '**Question list** shows every question, so you can go straight to one.'
      ],
      tour: [
        { quick: true, home: true, target: '#nav a[data-route="cards"]', title: 'Cards', text: 'Likely questions for your case. Show the answer, then mark it Got it or Review again.' }
      ]
    },
    {
      id: 'grill', title: 'Practise being grilled', summary: 'Random questions with a countdown',
      body: [
        { steps: ['Tap **Grill** and choose the categories.', 'Choose 30, 45, 60 or 90 seconds per question.', 'Tap **Start grilling** and answer out loud before the time runs out.', 'Reveal the answer and score yourself. Your score for the session is at the top.'] }
      ],
      tour: [
        { quick: true, home: true, target: '#nav a[data-route="grill"]', title: 'Grill', text: 'Random questions with a countdown, like the real Q&A. Answer out loud, then score yourself.' }
      ]
    },
    {
      id: 'present', title: 'Time your presentation', summary: 'Timer, script and key numbers',
      body: [
        '**Timer** gives each section its own time and shows your speaker notes below it, large enough to read while you talk. Tap **Start**, then **Next** for each section. The time is green, then amber near the end, then red when you go over.',
        '**Notes** shows the whole script. **Numbers** keeps labs, doses, dates and scores on one screen.',
        'The **search** button at the top looks through the questions, notes and numbers of your case.'
      ],
      tour: [
        { quick: true, home: true, target: '#nav a[data-route="timer"]', title: 'Timer', text: 'Rehearse with a time for each section and your speaker notes on screen.' },
        { home: true, target: '#nav a[data-route="notes"]', title: 'Notes', text: 'Your whole script, section by section.' },
        { home: true, target: '#nav a[data-route="numbers"]', title: 'Numbers', text: 'Labs, doses, dates and scores in one place, for a last look before you present.' }
      ]
    },
    {
      id: 'display', shared: true, title: 'Text size and dark mode', summary: 'Make it comfortable to read',
      body: ['Tap **Aa** at the top right. **A−** and **A+** change the size of the reading text, and you can choose **Match device**, **Light** or **Dark**.', 'Your choice is remembered on this device.'],
      tour: [
        { quick: true, home: true, target: '#btn-theme', title: 'Make it easy to read', text: 'Text size and dark mode are here. Larger text helps when your phone is on the podium.' }
      ]
    },
    {
      id: 'install', shared: true, title: 'Install it on your phone or laptop', summary: 'Open it like any other app',
      body: [
        { h: 'iPhone and iPad' }, { steps: ['Open the app’s link in **Safari**.', 'Tap the **Share** button (the square with an arrow).', 'Scroll down and tap **Add to Home Screen**, then **Add**.'] },
        { h: 'Android' }, { steps: ['Open the link in **Chrome**.', 'Tap **⋮** at the top right.', 'Tap **Install app** or **Add to Home screen**.'] },
        { h: 'Laptop (Chrome or Edge)' }, { steps: ['Open the link.', 'Click the install icon at the right end of the address bar, then **Install**.'] },
        { note: 'On iPhone and iPad, the Home Screen app and Safari keep separate data. Install first, then open your case from the icon.' }
      ]
    },
    {
      id: 'updates', shared: true, title: 'Updates and problems', summary: 'Get the latest version or report an error',
      body: ['When a new version is ready, a message appears with a **Reload** button. If something looks old or odd, close the app fully and open it again.', 'Your case and progress stay on this device and there is no backup, so keep your case file.', 'Found a mistake? Email **isaymotion@gmail.com** with a short description. Leave out anything that identifies a patient.']
    }
  ]
};
