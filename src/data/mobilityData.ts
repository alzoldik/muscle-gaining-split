import type { DayFocus } from './workoutData';

export type MobilityDayKind = DayFocus | 'rest';

export interface MobilityMove {
  id: string;
  nameAr: string;
  nameEn: string;
  dose: string;
  cues: string[];
  /** Existing looping demo clip (optional; falls back to static illustration image). */
  videoUrl?: string;
  posterUrl: string;
  /** Seconds for the timer button on timed stretches (e.g. 30). */
  timerSeconds?: number;
  youtubeUrl: string;
  /** Which day types mark this move with the "مهم النهارده" badge. */
  importantOn: MobilityDayKind[];
}

export const MOBILITY_NOTE =
  'اعمله كل يوم لو تقدر، والأحسن بعد الشغل. الإطالة شد مريح، مش وجع.';

export const MOBILITY_REST_DAY_NOTE = 'ده تمرين النهارده: ٨-١٠ دقايق';

export const MOBILITY_MOVES: MobilityMove[] = [
  {
    id: 'mob-thoracic-chair',
    nameAr: 'فرد أعلى الضهر على الكرسي',
    nameEn: 'Thoracic extension on chair',
    dose: '١٠ عدّات',
    cues: [
      'اسند أعلى ضهرك على حرف ضهر الكرسي وإيديك ورا راسك',
      'ارجع لورا من أعلى الضهر مش من أسفله',
      'طلّع نفس وانت راجع',
    ],
    posterUrl: 'src/assets/posters/thoracic-extension-on-chair-m01.jpg',
    youtubeUrl: 'https://www.youtube.com/results?search_query=thoracic+extension+on+chair',
    importantOn: ['upper', 'pull', 'push', 'rest'],
  },
  {
    id: 'mob-cat-cow',
    nameAr: 'القطة والجمل',
    nameEn: 'Cat-cow',
    dose: '١٠ عدّات',
    cues: [
      'قوّس ضهرك لفوق وبص لتحت، وبعدين انزل بضهرك وبص لقدام',
      'الحركة بطيئة مع النفس',
    ],
    videoUrl: 'src/assets/videos/cat-cow-stretch-9l6.mp4',
    posterUrl: 'src/assets/posters/cat-cow-stretch-9l6.jpg',
    youtubeUrl: 'https://www.youtube.com/results?search_query=cat+cow+stretch',
    importantOn: ['legs', 'rest'],
  },
  {
    id: 'mob-doorway-chest',
    nameAr: 'إطالة الباب للصدر',
    nameEn: 'Doorway chest stretch',
    dose: '٣٠ث × ٢ لكل جنب',
    cues: [
      'دراعك على الباب والكوع على مستوى الكتف',
      'لف جسمك للناحية التانية لحد ما تحس بشد في الصدر',
    ],
    videoUrl: 'src/assets/videos/standing-one-arm-chest-stretch-6c1.mp4',
    posterUrl: 'src/assets/posters/standing-one-arm-chest-stretch-6c1.jpg',
    timerSeconds: 30,
    youtubeUrl: 'https://www.youtube.com/results?search_query=doorway+chest+stretch',
    importantOn: ['upper', 'pull', 'push', 'rest'],
  },
  {
    id: 'mob-chin-tucks',
    nameAr: 'سحب الدقن لورا',
    nameEn: 'Chin tucks',
    dose: '١٠ عدّات · ثبات ٣ث',
    cues: [
      'ارجع بدقنك لورا كأنك بتعمل دقن مزدوجة',
      'عينك قدامك ومتبصش لتحت',
      'اثبت ٣ ثواني',
    ],
    posterUrl: 'src/assets/posters/chin-tucks-m04.jpg',
    youtubeUrl: 'https://www.youtube.com/results?search_query=chin+tucks+exercise+posture',
    importantOn: ['upper', 'pull', 'push', 'rest'],
  },
  {
    id: 'mob-hip-flexor',
    nameAr: 'إطالة مقدمة الحوض على ركبة',
    nameEn: 'Kneeling hip flexor stretch',
    dose: '٣٠ث لكل جنب',
    cues: [
      'ادفع الحوض لقدام واعصر الجلوتس',
      'القعدة الطويلة بتشد العضلات دي وبتتعب أسفل ضهرك',
    ],
    videoUrl: 'src/assets/videos/kneeling-hip-flexor-stretch-6c6.mp4',
    posterUrl: 'src/assets/posters/kneeling-hip-flexor-stretch-6c6.jpg',
    timerSeconds: 30,
    youtubeUrl: 'https://www.youtube.com/results?search_query=kneeling+hip+flexor+stretch',
    importantOn: ['legs', 'rest'],
  },
  {
    id: 'mob-wall-slides',
    nameAr: 'الدراعين على الحيطة',
    nameEn: 'Wall slides',
    dose: '١٠ عدّات',
    cues: [
      'ضهرك ودراعك لازقين في الحيطة',
      'طلّع دراعك لفوق ببطء من غير ما ضهرك يتقوّس',
      'كتفك لتحت بعيد عن ودنك',
    ],
    posterUrl: 'src/assets/posters/wall-slides-m06.jpg',
    youtubeUrl: 'https://www.youtube.com/results?search_query=scapular+wall+slides+exercise',
    importantOn: ['upper', 'pull', 'push', 'rest'],
  },
];

export const POSTURE_CARD = {
  title: 'ظبّط قعدتك',
  points: [
    'أعلى الشاشة قصاد عينك، ولو لابتوب حطه على ستاند واستخدم كيبورد وماوس منفصلين',
    'كوعك جنب جسمك بزاوية ٩٠ تقريبًا، وضهرك مسنود، ورجلك على الأرض',
    'بلاش تشتغل على الكنبة، ولو اضطريت حط مخدة ورا ضهرك وارفع اللابتوب',
    'قوم كل ٣٠-٤٥ دقيقة لمدة دقيقتين: سحب دقن ٥ مرات، لف كتافك لورا، وافتح صدرك',
    'ارفع الموبايل لمستوى عينك بدل ما تحني راسك',
  ],
};

export const DOCTOR_WARNING_CARD = {
  title: 'امتى تكشف',
  points: [
    'تنميل أو كهربا نازلة في الدراع أو الصوابع',
    'ضعف في قبضة الإيد أو الدراع',
    'وجع بيزيد لما تلف راسك أو تبص لفوق، أو بيصحّيك من النوم',
    'الوجع مكمّل أكتر من ٣ أسابيع رغم التعديلات',
    'وجع في الصدر أو ضيق نفس مع وجع الضهر: روح الطوارئ فورًا',
  ],
};

export const DELOAD_REMINDER =
  'كل ٦-٨ أسابيع اعمل أسبوع تخفيف: نص المجموعات وبعيد عن الفشل';
