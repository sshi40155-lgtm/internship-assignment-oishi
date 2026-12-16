// 手続きの「台帳」。手続きを増やす・直すときは、このファイルを編集する。

// 画面の質問への回答
export type Answers = {
  moveDate: string; // 例: "2027-03-25"。未入力なら空文字
  otherCity: boolean;
  hasMyNumberCard: boolean;
  familyKokuho: boolean;
  hasLicense: boolean;
  hasTv: boolean;
};

export type Procedure = {
  id: string;
  timing: "before" | "after"; // 引っ越し前 / 引っ越し後
  name: string;
  purpose: string; // 何のためか
  deadline: string; // いつまでに
  dueDays?: number; // 引っ越し日から数えた日数（マイナスは引っ越し前）
  place: string;
  items: string; // 必要なもの
  sourceUrl?: string;
  showIf?: (answers: Answers) => boolean; // 書かなければ全員に表示
};

export const procedures: Procedure[] = [
  {
    id: "gas",
    timing: "before",
    name: "ガスの開始（立ち合いあり）",
    purpose: "お湯やコンロを使うため。開始時に立ち会いが必要です。",
    deadline: "2週間前が目安（立ち会いの予約が埋まる前に）",
    dueDays: -14,
    place: "ガス会社",
    items: "新住所、使い始める日",
    sourceUrl: "https://www.athome.co.jp/contents/moving/process/utilities/",
  },
  {
    id: "mail",
    timing: "before",
    name: "郵便の転送",
    purpose: "旧住所あての自分の郵便を、届出日から1年間、新居に届けるため。",
    deadline: "2週間前が目安（登録に3〜7営業日かかる）",
    dueDays: -14,
    place: "郵便局の窓口・ポスト・ネット",
    items: "本人確認書類（ネットは本人確認済みのゆうID）",
    sourceUrl: "https://www.post.japanpost.jp/service/receive/relocation/",
  },
  {
    id: "electricity",
    timing: "before",
    name: "電気の開始",
    purpose: "入居した日から電気を使うため。",
    deadline: "1週間前が目安",
    dueDays: -7,
    place: "電力会社",
    items: "新住所、使い始める日",
    sourceUrl: "https://www.athome.co.jp/contents/moving/process/utilities/",
  },
  {
    id: "water",
    timing: "before",
    name: "水道の開始",
    purpose: "入居した日から水道を使うため。",
    deadline: "1週間前が目安",
    dueDays: -7,
    place: "新しい住所の水道局",
    items: "新住所、使い始める日",
    sourceUrl: "https://www.athome.co.jp/contents/moving/process/utilities/",
  },
  {
    id: "tenshutsu",
    timing: "before",
    name: "転出届",
    purpose:
      "今の役所に「出ていく」と伝えるため。引っ越し後の転入届に必要な準備です。",
    deadline: "引っ越しの前日まで",
    dueDays: -1,
    place: "今の住所の役所、またはマイナポータル",
    items: "本人確認書類（マイナンバーカードがあればネットで出せます）",
    sourceUrl: "https://www.soumu.go.jp/main_content/000986796.pdf",
    showIf: (answers) => answers.otherCity,
  },
  {
    id: "tennyu",
    timing: "after",
    name: "転入届",
    purpose: "住民票を新しい住所にするため。保険・年金・選挙の土台になります。",
    deadline: "引っ越しから14日以内",
    dueDays: 14,
    place: "新しい住所の役所の窓口",
    items: "マイナンバーカード（ない場合は転出証明書と本人確認書類）",
    sourceUrl: "https://www.soumu.go.jp/main_content/000986796.pdf",
    showIf: (answers) => answers.otherCity,
  },
  {
    id: "tenkyo",
    timing: "after",
    name: "転居届",
    purpose: "住民票を新しい住所にするため。保険・年金・選挙の土台になります。",
    deadline: "引っ越しから14日以内",
    dueDays: 14,
    place: "お住まいの役所の窓口",
    items: "本人確認書類",
    sourceUrl: "https://www.soumu.go.jp/main_content/000986796.pdf",
    showIf: (answers) => !answers.otherCity,
  },
  {
    id: "my-number",
    timing: "after",
    name: "マイナンバーカードの住所変更",
    purpose: "カードを引き続き使うため。住民票の届出と同じ日にすると楽です。",
    deadline: "引っ越しから14日以内",
    dueDays: 14,
    place: "新しい住所の役所の窓口",
    items: "マイナンバーカード、暗証番号",
    sourceUrl: "https://www.kojinbango-card.go.jp/faq_change1/",
    showIf: (answers) => answers.hasMyNumberCard,
  },
  {
    id: "kokuho",
    timing: "after",
    name: "国民健康保険の学生向け届出",
    purpose: "進学で住民票を移しても、実家の国民健康保険に入り続けるため。",
    deadline: "14日以内（文京区の例。自治体に確認）",
    dueDays: 14,
    place: "実家がある市区町村の役所",
    items: "在学証明書、新しい住所の住民票、本人確認書類など",
    sourceUrl:
      "https://www.city.bunkyo.lg.jp/tetsuzuki/kokuho/hihoken/hihoken-syugakusya.html",
    showIf: (answers) => answers.otherCity && answers.familyKokuho,
  },
  {
    id: "license",
    timing: "after",
    name: "運転免許証の住所変更",
    purpose: "免許証の住所を正しくし、身分証としても使えるようにするため。",
    deadline: "早めに",
    place: "新しい住所の警察署など",
    items: "運転免許証、新しい住所が分かる書類（住民票など）",
    sourceUrl:
      "https://www.keishicho.metro.tokyo.lg.jp/menkyo/koshin/kisai00.html",
    showIf: (answers) => answers.hasLicense,
  },
  {
    id: "bank-phone",
    timing: "after",
    name: "銀行・携帯などの住所変更",
    purpose: "カードや大切な書類が旧住所に届くのを防ぐため。",
    deadline: "早めに",
    place: "各社のサイトやアプリ",
    items: "各社のログイン情報、本人確認書類",
  },
  {
    id: "nhk",
    timing: "after",
    name: "NHKの契約・免除の確認",
    purpose: "テレビなどがある場合に必要なため。学生は免除の対象になることもあります。",
    deadline: "テレビなどを置いた月の翌々月末まで",
    place: "NHKのサイト",
    items: "免除を申請する場合は学生証など",
    sourceUrl: "https://financial-field.com/living/entry-255748",
    showIf: (answers) => answers.hasTv,
  },
];
