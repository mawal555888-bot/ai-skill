import { LanguageCode, UserRole } from '../types';

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: 'English',
  fr: 'Français',
  sw: 'Kiswahili',
  so: 'Soomaali',
};

export interface TranslationDictionary {
  brandName: string;
  navMatching: string;
  navMentorship: string;
  navReturnships: string;
  navImpact: string;
  signOut: string;
  workspaceProgress: string;
  roleLabels: Record<UserRole, string>;
  auth: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    statConversionLabel: string;
    statPlacedLabel: string;
    statMarketsLabel: string;
    demoHeading: string;
    demoSubheading: string;
    demoTalentBtn: string;
    demoMentorBtn: string;
    demoPartnerBtn: string;
    tabSignIn: string;
    tabCreateAccount: string;
    tabReset: string;
    emailLabel: string;
    passwordLabel: string;
    fullNameLabel: string;
    roleLabel: string;
    hostLocationLabel: string;
    preferredLangLabel: string;
    signInBtn: string;
    createAccountBtn: string;
    sendResetBtn: string;
    forgotPasswordLink: string;
    backToSignIn: string;
    resetSuccessTitle: string;
    resetSuccessDesc: string;
  };
  workspace: {
    greetingPrefix: string;
    matchingTitle: string;
    matchingSubtitle: string;
    mentorshipTitle: string;
    mentorshipSubtitle: string;
    returnshipsTitle: string;
    returnshipsSubtitle: string;
    viewRolesTab: string;
    viewTalentTab: string;
    searchPlaceholder: string;
    applyOneClick: string;
    appliedLabel: string;
    sendInvite: string;
    invitedLabel: string;
    readinessTitle: string;
    scheduleSession: string;
    milestonesTitle: string;
    feedbackTitle: string;
    postReturnship: string;
    conversionPathway: string;
    mentorSupport: string;
    deliverablesTitle: string;
    applyToTrial: string;
  };
  impact: {
    trackTag: string;
    title: string;
    subtitle: string;
    sdg8: string;
    sdg10: string;
    sdg17: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brandName: 'TalentBridge Fellows',
    navMatching: 'Skills Matching',
    navMentorship: 'Mentorship',
    navReturnships: 'Returnships',
    navImpact: 'PLP Impact',
    signOut: 'Sign Out',
    workspaceProgress: 'Readiness',
    roleLabels: {
      talent: 'Skilled Talent / Fellow',
      mentor: 'Industry Mentor',
      partner: 'Hiring Partner',
    },
    auth: {
      heroEyebrow: 'PLP Hackathon Track 3 · Local Experience & Networks',
      heroTitle: 'Bridging displaced professionals to local work experience and global teams.',
      heroSubtitle:
        'Skills-first verification, structured industry mentorship, and paid 4-to-12 week returnships engineered to convert talent into full-time hires.',
      statConversionLabel: '12-week full-time conversion',
      statPlacedLabel: 'Verified displaced fellows',
      statMarketsLabel: 'Host & remote ecosystems',
      demoHeading: 'Instant Demo Login (1-Click)',
      demoSubheading: 'Explore any role workspace immediately with pre-loaded data.',
      demoTalentBtn: 'Continue as Sample Talent',
      demoMentorBtn: 'Continue as Sample Mentor',
      demoPartnerBtn: 'Continue as Hiring Partner',
      tabSignIn: 'Sign In',
      tabCreateAccount: 'Create Account',
      tabReset: 'Reset Password',
      emailLabel: 'Work or personal email',
      passwordLabel: 'Password',
      fullNameLabel: 'Full name',
      roleLabel: 'Select your role',
      hostLocationLabel: 'Host city or region',
      preferredLangLabel: 'Preferred language',
      signInBtn: 'Sign in to workspace',
      createAccountBtn: 'Create account & enter workspace',
      sendResetBtn: 'Send recovery instructions',
      forgotPasswordLink: 'Forgot password?',
      backToSignIn: 'Return to Sign In',
      resetSuccessTitle: 'Recovery link dispatched',
      resetSuccessDesc:
        'If an account matches this email, instructions to reset your password have been sent.',
    },
    workspace: {
      greetingPrefix: 'Active workspace',
      matchingTitle: 'Skills-First Matching Engine',
      matchingSubtitle:
        'Connect verified displaced professionals with host-market teams and remote roles by demonstrated capability.',
      mentorshipTitle: 'Mentor-Fellowship Tracker',
      mentorshipSubtitle:
        'Structured local context calibration, warm industry introductions, and milestone-based readiness tracking.',
      returnshipsTitle: 'Paid Returnship Marketplace',
      returnshipsSubtitle:
        '4-to-12 week paid trials with defined deliverables, dedicated mentorship, and clear full-time conversion pathways.',
      viewRolesTab: 'Matched Roles',
      viewTalentTab: 'Verified Talent Pool',
      searchPlaceholder: 'Search by skill, domain, title, or host city...',
      applyOneClick: 'Apply in 1 Click',
      appliedLabel: 'Applied',
      sendInvite: 'Send Fellowship Invite',
      invitedLabel: 'Invite Sent',
      readinessTitle: 'Fellowship Readiness Progress',
      scheduleSession: 'Schedule 1:1 Session',
      milestonesTitle: 'Fellowship Milestones & Local Calibration',
      feedbackTitle: 'Mentor Feedback & Network Notes',
      postReturnship: 'Post Paid Returnship',
      conversionPathway: 'Full-Time Conversion',
      mentorSupport: 'Mentor Pairing',
      deliverablesTitle: 'Trial Deliverables & Conversion Readiness',
      applyToTrial: 'Apply to Paid Trial',
    },
    impact: {
      trackTag: 'Power Learn Project Mini Hackathon · Track 3: Local Experience & Networks',
      title: 'Turning displaced credentials into verifiable local traction.',
      subtitle:
        'TalentBridge Fellows eliminates the "no local experience" barrier through skills-first matching, structured mentor advocacy, and paid conversion trials.',
      sdg8: 'SDG 8 · Decent Work & Economic Growth',
      sdg10: 'SDG 10 · Reduced Inequalities',
      sdg17: 'SDG 17 · Partnerships for the Goals',
    },
  },
  fr: {
    brandName: 'TalentBridge Fellows',
    navMatching: 'Appariement',
    navMentorship: 'Mentorat',
    navReturnships: 'Stages rémunérés',
    navImpact: 'Impact PLP',
    signOut: 'Déconnexion',
    workspaceProgress: 'Préparation',
    roleLabels: {
      talent: 'Talent qualifié / Fellow',
      mentor: 'Mentor industriel',
      partner: 'Partenaire recruteur',
    },
    auth: {
      heroEyebrow: 'Hackathon PLP Voie 3 · Expérience locale et réseaux',
      heroTitle: 'Relier les professionnels déplacés à une expérience locale et aux équipes mondiales.',
      heroSubtitle:
        'Validation par les compétences, mentorat structuré et stages de retour rémunérés de 4 à 12 semaines menant à un emploi durable.',
      statConversionLabel: 'Conversion temps plein (12 sem.)',
      statPlacedLabel: 'Talents vérifiés accompagnés',
      statMarketsLabel: 'Écosystèmes hôtes et distants',
      demoHeading: 'Connexion Démo Instantanée (1 Clic)',
      demoSubheading: 'Testez chaque rôle immédiatement avec des données préchargées.',
      demoTalentBtn: 'Continuer en tant que Talent',
      demoMentorBtn: 'Continuer en tant que Mentor',
      demoPartnerBtn: 'Continuer en tant que Recruteur',
      tabSignIn: 'Connexion',
      tabCreateAccount: 'Créer un compte',
      tabReset: 'Réinitialiser',
      emailLabel: 'Adresse e-mail',
      passwordLabel: 'Mot de passe',
      fullNameLabel: 'Nom complet',
      roleLabel: 'Choisissez votre rôle',
      hostLocationLabel: 'Ville ou région d’accueil',
      preferredLangLabel: 'Langue préférée',
      signInBtn: 'Accéder à l’espace',
      createAccountBtn: 'Créer un compte et démarrer',
      sendResetBtn: 'Envoyer le lien de réinitialisation',
      forgotPasswordLink: 'Mot de passe oublié ?',
      backToSignIn: 'Retour à la connexion',
      resetSuccessTitle: 'Lien envoyé',
      resetSuccessDesc:
        'Si un compte correspond à cet e-mail, les instructions de réinitialisation ont été envoyées.',
    },
    workspace: {
      greetingPrefix: 'Espace actif',
      matchingTitle: 'Moteur d’Appariement par Compétences',
      matchingSubtitle:
        'Connectez des professionnels déplacés vérifiés aux équipes locales et distantes selon leurs compétences réelles.',
      mentorshipTitle: 'Suivi Mentorat & Fellowship',
      mentorshipSubtitle:
        'Calibration au marché local, introductions réseau ciblées et progression par jalons.',
      returnshipsTitle: 'Marché des Stages Rémunérés',
      returnshipsSubtitle:
        'Essais rémunérés de 4 à 12 semaines avec livrables clairs, mentorat dédié et conversion en CDI.',
      viewRolesTab: 'Postes compatibles',
      viewTalentTab: 'Vivier de talents',
      searchPlaceholder: 'Rechercher par compétence, domaine ou ville...',
      applyOneClick: 'Postuler en 1 clic',
      appliedLabel: 'Candidature envoyée',
      sendInvite: 'Inviter à un entretien',
      invitedLabel: 'Invitation envoyée',
      readinessTitle: 'Progression de Préparation',
      scheduleSession: 'Planifier une session 1:1',
      milestonesTitle: 'Jalons du Fellowship & Marché Local',
      feedbackTitle: 'Notes du Mentor & Réseau',
      postReturnship: 'Publier un stage rémunéré',
      conversionPathway: 'Parcours temps plein',
      mentorSupport: 'Soutien mentor',
      deliverablesTitle: 'Livrables et préparation à l’embauche',
      applyToTrial: 'Postuler à l’essai rémunéré',
    },
    impact: {
      trackTag: 'Mini Hackathon Power Learn Project · Voie 3 : Expérience locale & Réseaux',
      title: 'Transformer les diplômes déplacés en expérience locale vérifiable.',
      subtitle:
        'TalentBridge Fellows supprime la barrière du manque d’expérience locale grâce à l’appariement par compétences, au mentorat actif et aux essais rémunérés.',
      sdg8: 'ODD 8 · Travail décent et croissance économique',
      sdg10: 'ODD 10 · Inégalités réduites',
      sdg17: 'ODD 17 · Partenariats pour les objectifs',
    },
  },
  sw: {
    brandName: 'TalentBridge Fellows',
    navMatching: 'Ulinganishi wa Ujuzi',
    navMentorship: 'Ushauri',
    navReturnships: 'Majaribio ya Kazi',
    navImpact: 'Athari za PLP',
    signOut: 'Toka',
    workspaceProgress: 'Utayari',
    roleLabels: {
      talent: 'Mtaalamu / Fellow',
      mentor: 'Mshauri wa Sekta',
      partner: 'Mshirika Mwajiri',
    },
    auth: {
      heroEyebrow: 'PLP Hackathon Njia ya 3 · Uzoefu wa Ndani na Mitandao',
      heroTitle: 'Kuunganisha wataalamu waliohamishwa na uzoefu wa ndani na timu za kimataifa.',
      heroSubtitle:
        'Uthibitishaji wa ujuzi kwanza, ushauri wa kitaalamu, na majaribio ya kazi yenye malipo ya wiki 4–12 kuelekea ajira ya kudumu.',
      statConversionLabel: 'Ajira kamili baada ya wiki 12',
      statPlacedLabel: 'Wataalamu waliothibitishwa',
      statMarketsLabel: 'Miji mwenyeji na kazi za mbali',
      demoHeading: 'Ingia Haraka kwa Majaribio (Bofya 1)',
      demoSubheading: 'Kagua nafasi yoyote mara moja ukiwa na data kamili ya mfano.',
      demoTalentBtn: 'Endelea kama Mtaalamu',
      demoMentorBtn: 'Endelea kama Mshauri',
      demoPartnerBtn: 'Endelea kama Mwajiri',
      tabSignIn: 'Ingia',
      tabCreateAccount: 'Fungua Akaunti',
      tabReset: 'Weka Upya Nenosiri',
      emailLabel: 'Barua pepe',
      passwordLabel: 'Nenosiri',
      fullNameLabel: 'Jina kamili',
      roleLabel: 'Chagua nafasi yako',
      hostLocationLabel: 'Mji au eneo unakoishi',
      preferredLangLabel: 'Lugha unayopendelea',
      signInBtn: 'Ingia kazini',
      createAccountBtn: 'Fungua akaunti na uanze',
      sendResetBtn: 'Tuma maelekezo ya nenosiri',
      forgotPasswordLink: 'Umesahau nenosiri?',
      backToSignIn: 'Rudi kuingia',
      resetSuccessTitle: 'Maelekezo yametumwa',
      resetSuccessDesc:
        'Ikiwa akaunti inalingana na barua pepe hii, maelekezo ya kuweka upya nenosiri yametumwa.',
    },
    workspace: {
      greetingPrefix: 'Kituo cha kazi',
      matchingTitle: 'Mfumo wa Ulinganishi wa Ujuzi',
      matchingSubtitle:
        'Unganisha wataalamu waliothibitishwa na timu za ndani na za kimataifa kwa uwezo wao halisi.',
      mentorshipTitle: 'Ufuatiliaji wa Ushauri na Fellowship',
      mentorshipSubtitle:
        'Mwongozo wa soko la ndani, utambulisho wa mitandao, na hatua za maandalizi.',
      returnshipsTitle: 'Soko la Majaribio ya Kazi yenye Malipo',
      returnshipsSubtitle:
        'Majaribio ya wiki 4–12 yenye malipo, majukumu bayana, ushauri, na njia ya ajira ya kudumu.',
      viewRolesTab: 'Nafasi Zinazofaa',
      viewTalentTab: 'Orodha ya Wataalamu',
      searchPlaceholder: 'Tafuta kwa ujuzi, sekta, au mji...',
      applyOneClick: 'Omba kwa Bofya 1',
      appliedLabel: 'Imeombwa',
      sendInvite: 'Tuma Mwaliko wa Usaili',
      invitedLabel: 'Mwaliko Umetumwa',
      readinessTitle: 'Maendeleo ya Utayari wa Fellowship',
      scheduleSession: 'Panga Kipindi cha 1:1',
      milestonesTitle: 'Hatua za Ushauri na Soko la Ndani',
      feedbackTitle: 'Maoni ya Mshauri na Mitandao',
      postReturnship: 'Tangaza Jaribio lenye Malipo',
      conversionPathway: 'Njia ya Ajira ya Kudumu',
      mentorSupport: 'Msaada wa Mshauri',
      deliverablesTitle: 'Malengo ya Jaribio na Utayari wa Ajira',
      applyToTrial: 'Omba Jaribio lenye Malipo',
    },
    impact: {
      trackTag: 'Power Learn Project Mini Hackathon · Njia ya 3: Uzoefu wa Ndani & Mitandao',
      title: 'Kubadilisha vyeti vya wataalamu kuwa uzoefu halisi wa ndani.',
      subtitle:
        'TalentBridge Fellows huondoa kikwazo cha kukosa uzoefu wa ndani kupitia ulinganishi wa ujuzi, ushauri wa moja kwa moja, na majaribio yenye malipo.',
      sdg8: 'SDG 8 · Kazi Bora na Ukuaji wa Kiuchumi',
      sdg10: 'SDG 10 · Kupunguza Tofauti',
      sdg17: 'SDG 17 · Ushirikiano kwa Malengo',
    },
  },
  so: {
    brandName: 'TalentBridge Fellows',
    navMatching: 'Isku-xirka Xirfadaha',
    navMentorship: 'Hagidda',
    navReturnships: 'Shaqo-tijaabooyinka',
    navImpact: 'Saameynta PLP',
    signOut: 'Ka bax',
    workspaceProgress: 'Diyaargarowga',
    roleLabels: {
      talent: 'Xirfadle / Fellow',
      mentor: 'La-taliye Warshadeed',
      partner: 'Shaqo-bixiye',
    },
    auth: {
      heroEyebrow: 'PLP Hackathon Qaybta 3 · Khibradda Maxalliga & Shabakadaha',
      heroTitle: 'Ku xiridda xirfadlayaasha barakacay khibrad maxalli ah iyo kooxo caalami ah.',
      heroSubtitle:
        'Xaqiijinta xirfadda, hagid qaabaysan, iyo shaqo-tijaabooyin lacag leh oo 4–12 toddobaad ah kuwaas oo u horseeda shaqo joogto ah.',
      statConversionLabel: 'Shaqo joogto ah (12 toddobaad)',
      statPlacedLabel: 'Xirfadlayaal la xaqiijiyay',
      statMarketsLabel: 'Suuqyada martigeliya & fog',
      demoHeading: 'Gelitaan Degdeg ah (1 Guji)',
      demoSubheading: 'Tijaabi door kasta isla markiiba adigoo isticmaalaya xog diyaarsan.',
      demoTalentBtn: 'Sii wad sidii Xirfadle',
      demoMentorBtn: 'Sii wad sidii La-taliye',
      demoPartnerBtn: 'Sii wad sidii Shaqo-bixiye',
      tabSignIn: 'Soo gal',
      tabCreateAccount: 'Samee Akoon',
      tabReset: 'Dib u deji Furaha',
      emailLabel: 'Cinwaanka iimaylka',
      passwordLabel: 'Furaha sirta',
      fullNameLabel: 'Magaca oo buuxa',
      roleLabel: 'Dooro doorkaaga',
      hostLocationLabel: 'Magaalada ama gobolka martida',
      preferredLangLabel: 'Luuqadda la doorbiday',
      signInBtn: 'Soo gal goobta shaqada',
      createAccountBtn: 'Samee akoon oo bilow',
      sendResetBtn: 'Dir tilmaamaha dib-u-dejinta',
      forgotPasswordLink: 'Ma ilowday furaha?',
      backToSignIn: 'Ku noqo Soo gal',
      resetSuccessTitle: 'Tilmaamaha waa la diray',
      resetSuccessDesc:
        'Haddii akoon u dhigmo iimaylkan, tilmaamaha dib-u-dejinta furaha waa la diray.',
    },
    workspace: {
      greetingPrefix: 'Goobta shaqada',
      matchingTitle: 'Mashiinka Isku-xirka Xirfadaha',
      matchingSubtitle:
        'Ku xir xirfadlayaasha la xaqiijiyay kooxaha maxalliga ah iyo shaqooyinka fog iyadoo lagu saleynayo awooddooda.',
      mentorshipTitle: 'Raadraaca Hagidda & Fellowship',
      mentorshipSubtitle:
        'La-qabsiga suuqa maxalliga ah, isbarashada shabakadaha, iyo cabbirka diyaargarowga.',
      returnshipsTitle: 'Suuqa Shaqo-Tijaabooyinka Lacagta Leh',
      returnshipsSubtitle:
        'Tijaabooyin 4–12 toddobaad ah oo mushahar leh, hawlo cad, hagid joogto ah, iyo fursad shaqo joogto ah.',
      viewRolesTab: 'Shaqooyinka Ku Habboon',
      viewTalentTab: 'Liiska Xirfadlayaasha',
      searchPlaceholder: 'Raadi xirfad, qayb, ama magaalo...',
      applyOneClick: 'Codso 1 Guji',
      appliedLabel: 'La codsaday',
      sendInvite: 'Dir Martiqaad Wareysi',
      invitedLabel: 'Martiqaad la diray',
      readinessTitle: 'Horumarka Diyaargarowga Fellowship',
      scheduleSession: 'Ballanso Kulan 1:1',
      milestonesTitle: 'Marxaladaha Hagidda & Suuqa Maxalliga',
      feedbackTitle: 'Fikradaha La-taliyaha & Shabakadda',
      postReturnship: 'Soo dheji Shaqo-Tijaabo',
      conversionPathway: 'Jidka Shaqada Joogtada ah',
      mentorSupport: 'Taageerada La-taliyaha',
      deliverablesTitle: 'Hawlaha Tijaabada & Diyaargarowga',
      applyToTrial: 'Codso Tijaabada Lacagta Leh',
    },
    impact: {
      trackTag: 'Power Learn Project Mini Hackathon · Qaybta 3: Khibradda Maxalliga & Shabakadaha',
      title: 'U beddelidda shahaadooyinka barakacay khibrad maxalli ah oo la xaqiijin karo.',
      subtitle:
        'TalentBridge Fellows waxay meesha ka saartaa caqabadda khibrad la’aanta maxalliga ah iyadoo adeegsanaysa xirfad-ku-xirid, hagid toos ah, iyo tijaabooyin mushahar leh.',
      sdg8: 'SDG 8 · Shaqo Wanaagsan & Koboc Dhaqaale',
      sdg10: 'SDG 10 · Yaraynta Sinnaan-la’aanta',
      sdg17: 'SDG 17 · Iskaashiga Yoolalka',
    },
  },
};
