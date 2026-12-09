(function () {
  const LANG_STORAGE_KEY = 'diarySmartWebsiteLang';

  const TRANSLATIONS = {
    en: {
      nav_home: 'Home',
      nav_about: 'About',
      nav_get_app: 'Get App',
      nav_contact: 'Contact',
      hero_pill: 'PWA • EN / SW / AR • World Wide',
      hero_title: 'Your Life, Organized Smarter.',
      hero_subtitle: 'One simple place for your daily diary, tasks, world-wide expenses, and personal goals — ready on web and mobile.',
      cta_get_app: 'Get App',
      cta_learn_more: 'Learn More',
      about_title: 'About Diary Smart',
      about_desc: 'Designed to keep daily notes, tasks, and multi-currency money tracking clear without clutter.',
      feat_diary: 'Smart Diary',
      feat_diary_desc: 'Write daily entries, track mood and priority, and stay consistent.',
      feat_tasks: 'Tasks & Goals',
      feat_tasks_desc: 'Organize daily, weekly, and monthly tasks alongside your goals.',
      feat_expenses: 'World-Wide Expenses',
      feat_expenses_desc: 'Track income and spending in global currencies with monthly reports.',
      img_caption: 'World-wide currency selection, summaries, monthly report, and chart.',
      video_fallback: 'Your browser does not support video playback.',
      video_caption: 'Quick walkthrough: how to use Diary Smart on web and mobile.',
      owner_kicker: 'Owner & Developer Story',
      owner_name: 'MOHAMED MOHAMED',
      owner_role_label: 'Owner & Developer',
      owner_p1: 'Diary Smart was born from a practical everyday need: having one reliable place to record daily reflections, organize daily, weekly, and monthly tasks, track goals, and monitor income and expenses without jumping across scattered tools. Many people lose important ideas, miss deadlines, or lose track of daily spending simply because their notes, reminders, and finances are disconnected.',
      owner_p2: 'Building this app has been a full-stack PWA journey spanning journaling, tasks, multi-language support (EN, SW, AR), cloud backend and database integration, reminders and push notifications, global currency expense tracking, clean external code, a custom domain, and a dedicated website built with care.',
      owner_p3: 'For the user, Diary Smart is built to bring calm structure and clarity to busy days—helping you remember what matters, stay on top of commitments, see where your money goes across currencies, and work smoothly whether online or on the go.',
      get_app_title: 'Get Diary Smart',
      get_app_desc: 'Launch Diary Smart directly in your browser or install it on your phone or computer home screen for fast access.',
      launch_web_app: 'Launch Web App',
      open_workspace: 'Open Workspace',
      contact_title: 'Contact Us',
      contact_desc: 'Reach out for support, feedback, or updates through our official channels.',
      email_label: 'Email',
      copy_btn: 'Copy',
      copied_msg: 'Copied diarysmartapp@gmail.com to clipboard.',
      footer_tagline: 'Your Life, Organized Smarter.',
      footer_rights: '© 2026 Diary Smart. All rights reserved.'
    },
    sw: {
      nav_home: 'Nyumbani',
      nav_about: 'Kuhusu',
      nav_get_app: 'Pata App',
      nav_contact: 'Mawasiliano',
      hero_pill: 'PWA • EN / SW / AR • Dunia Nzima',
      hero_title: 'Maisha Yako, Yamepangwa kwa Ujanja Zaidi.',
      hero_subtitle: 'Sehemu moja rahisi kwa shajara yako ya kila siku, kazi, matumizi ya dunia nzima, na malengo — kwenye simu na kompyuta.',
      cta_get_app: 'Pata App',
      cta_learn_more: 'Jifunze Zaidi',
      about_title: 'Kuhusu Diary Smart',
      about_desc: 'Imeundwa kurahisisha kumbukumbu za kila siku, kazi, na ufuatiliaji wa fedha wa kimataifa bila msongamano.',
      feat_diary: 'Shajara Mahiri',
      feat_diary_desc: 'Andika kumbukumbu za kila siku, fuatilia hali na kipaumbele, na endelea vizuri.',
      feat_tasks: 'Kazi na Malengo',
      feat_tasks_desc: 'Panga kazi za kila siku, wiki, na mwezi pamoja na malengo yako.',
      feat_expenses: 'Matumizi ya Dunia Nzima',
      feat_expenses_desc: 'Fuatilia mapato na matumizi kwa sarafu mbalimbali pamoja na ripoti za mwezi.',
      img_caption: 'Uchaguzi wa sarafu za dunia nzima, muhtasari, ripoti ya mwezi, na chati.',
      video_fallback: 'Kivinjari chako hakitumii uchezaji wa video.',
      video_caption: 'Mwongozo mfupi: jinsi ya kutumia Diary Smart kwenye simu na kompyuta.',
      owner_kicker: 'Simulizi ya Mmiliki na Msanidi',
      owner_name: 'MOHAMED MOHAMED',
      owner_role_label: 'Mmiliki na Msanidi',
      owner_p1: 'Diary Smart ilizaliwa kutokana na hitaji la kweli la kila siku: kuwa na sehemu moja ya kuaminika ya kuandika kumbukumbu, kupanga kazi za kila siku, wiki, na mwezi, kufuatilia malengo, na kusimamia mapato na matumizi bila kuhamahama kwenye zana nyingi. Watu wengi hupoteza mawazo muhimu, huchelewa majukumu, au hushindwa kufuatilia matumizi ya kila siku kwa sababu shajara, vikumbusho, na fedha zao vimetawanyika.',
      owner_p2: 'Kujenga app hii imekuwa safari kamili ya uhandisi wa full-stack PWA—kuanzia misingi ya shajara na kazi, usaidizi wa lugha nyingi (EN, SW, AR), kuunganisha backend ya wingu na database, mfumo wa vikumbusho na push notifications, ufuatiliaji wa matumizi kwa sarafu za dunia, kupanga code safi za nje, hadi kikoa maalum na website iliyojengwa kwa umakini.',
      owner_p3: 'Kwa mtumiaji, Diary Smart imeundwa kuleta utulivu na mpangilio mzuri kwenye siku zenye shughuli nyingi—ikikusaidia kukumbuka yaliyo muhimu, kutimiza ahadi zako, kuona matumizi yako kwa sarafu mbalimbali, na kufanya kazi kwa urahisi ukiwa mtandaoni au safarini.',
      get_app_title: 'Pata Diary Smart',
      get_app_desc: 'Fungua Diary Smart moja kwa moja kwenye kivinjari au isakinishe kwenye skrini ya simu au kompyuta yako.',
      launch_web_app: 'Fungua Web App',
      open_workspace: 'Fungua Sehemu ya Kazi',
      contact_title: 'Wasiliana Nasi',
      contact_desc: 'Wasiliana nasi kwa msaada, maoni, au taarifa mpya kupitia njia zetu rasmi.',
      email_label: 'Barua Pepe',
      copy_btn: 'Nakili',
      copied_msg: 'Imenakiliwa: diarysmartapp@gmail.com',
      footer_tagline: 'Maisha Yako, Yamepangwa kwa Ujanja Zaidi.',
      footer_rights: '© 2026 Diary Smart. Haki zote zimehifadhiwa.'
    },
    ar: {
      nav_home: 'الرئيسية',
      nav_about: 'عن التطبيق',
      nav_get_app: 'تحميل التطبيق',
      nav_contact: 'تواصل معنا',
      hero_pill: 'تطبيق ويب تقدمي • EN / SW / AR • عالمي',
      hero_title: 'حياتك منظمة بذكاء أكبر.',
      hero_subtitle: 'مساحة واحدة بسيطة ليومياتك، ومهامك، ومصروفاتك بعملات عالمية، وأهدافك على الويب والهاتف.',
      cta_get_app: 'احصل على التطبيق',
      cta_learn_more: 'اعرف المزيد',
      about_title: 'عن Diary Smart',
      about_desc: 'مصمم ليجعل تدوين اليوميات وإدارة المهام وتتبع المصروفات بعدة عملات واضحاً وبسيطاً.',
      feat_diary: 'اليوميات الذكية',
      feat_diary_desc: 'دوّن يومياتك اليومية وتابع حالتك وأولوياتك باستمرار.',
      feat_tasks: 'المهام والأهداف',
      feat_tasks_desc: 'نظّم مهامك اليومية والأسبوعية والشهرية مع أهدافك.',
      feat_expenses: 'المصروفات العالمية',
      feat_expenses_desc: 'تابع الدخل والمصروفات بعملات متعددة مع تقارير شهرية.',
      img_caption: 'اختيار العملات العالمية، والملخصات، والتقرير الشهري، والرسم البياني.',
      video_fallback: 'متصفحك لا يدعم تشغيل الفيديو.',
      video_caption: 'شرح سريع: كيفية استخدام Diary Smart على الويب والهاتف.',
      owner_kicker: 'قصة المالك والمطور',
      owner_name: 'MOHAMED MOHAMED',
      owner_role_label: 'المالك والمطور',
      owner_p1: 'وُلدت Diary Smart من حاجة يومية عملية: وجود مكان موثوق واحد لتدوين الخواطر اليومية، وتنظيم المهام اليومية والأسبوعية والشهرية، ومتابعة الأهداف، ومراقبة الدخل والمصروفات دون التنقل بين أدوات متفرقة. يفقد كثيرون أفكاراً مهمة أو مواعيد أو متابعة لمصاريفهم لأن مذكراتهم وتنبيهاتهم وأموالهم منفصلة.',
      owner_p2: 'كان بناء هذا التطبيق رحلة متكاملة لتطوير تطبيق ويب تقدمي (PWA) شملت اليوميات والمهام، ودعم تعدد اللغات (EN، SW، AR)، وربط الخادم السحابي وقاعدة البيانات، والتذكيرات والإشعارات الفورية، وتتبع المصروفات بالعملات العالمية، وتنظيم الأكواد الخارجية النظيفة، وصولاً إلى نطاق خاص وموقع إلكتروني صُمم بعناية.',
      owner_p3: 'بالنسبة للمستخدم، صُممت Diary Smart لتمنح الأيام المزدحمة تنظيماً ووضوحاً؛ فتساعدك على تذكر ما يهمك، والالتزام بمهامك، ومعرفة أين تذهب أموالك بمختلف العملات، والعمل بسلاسة سواء متصلاً بالإنترنت أو أثناء التنقل.',
      get_app_title: 'احصل على Diary Smart',
      get_app_desc: 'افتح Diary Smart مباشرة في المتصفح أو ثبّتها على الشاشة الرئيسية لهاتفك أو حاسوبك.',
      launch_web_app: 'تشغيل تطبيق الويب',
      open_workspace: 'فتح مساحة العمل',
      contact_title: 'تواصل معنا',
      contact_desc: 'تواصل معنا للدعم أو الملاحظات أو التحديثات عبر قنواتنا الرسمية.',
      email_label: 'البريد الإلكتروني',
      copy_btn: 'نسخ',
      copied_msg: 'تم نسخ diarysmartapp@gmail.com إلى الحافظة.',
      footer_tagline: 'حياتك منظمة بذكاء أكبر.',
      footer_rights: '© 2026 Diary Smart. جميع الحقوق محفوظة.'
    }
  };

  function applyLanguage(lang) {
    const selected = TRANSLATIONS[lang] ? lang : 'en';
    const dict = TRANSLATIONS[selected];

    document.documentElement.lang = selected;
    document.documentElement.dir = selected === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = selected === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === selected);
    });

    localStorage.setItem(LANG_STORAGE_KEY, selected);
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  function closeMobileMenu() {
    if (!mobileMenuBtn || !mainNav) return;
    mainNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeMobileMenu();
      }
    });
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyFeedback = document.getElementById('copyFeedback');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'diarysmartapp@gmail.com';
      const activeLang = localStorage.getItem(LANG_STORAGE_KEY) || 'en';
      const msg = (TRANSLATIONS[activeLang] && TRANSLATIONS[activeLang].copied_msg) || email;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('input');
          temp.value = email;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        if (copyFeedback) copyFeedback.textContent = msg;
      } catch (err) {
        if (copyFeedback) copyFeedback.textContent = email;
      }
    });
  }

  const savedLang = localStorage.getItem(LANG_STORAGE_KEY) || 'en';
  applyLanguage(savedLang);
})();