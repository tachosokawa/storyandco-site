// 2026/12 デザインレギュレーション（修正依頼③で全ページの基準に）
// ・画面いっぱいの横線は欄の切れ目にだけ引く（2px）。縦線で画面を区切らない
// ・欄の中は左右に余白をとり、並ぶものはカード、文字だけの一覧は内側の細い線、文章だけの欄は余白で区切る
// ・「〜をもっとみる」は欄の右下の文字リンク

// 欄の切れ目の全幅の線（2px）
export const SECTION_RULE = 'border-b-2 border-[#2d2a24]'
// 欄の中身の幅と余白。スマホは見出しの上を広めにとり、欄が変わったことを伝える
export const SECTION_INNER = 'max-w-[1280px] mx-auto px-[20px] md:px-[40px] lg:px-[64px] pt-[72px] pb-[48px] md:pt-[64px] md:pb-[56px] lg:py-[72px]'
// 欄の中身の左右の余白だけ（上下は各欄で決める）
export const INNER_X = 'max-w-[1280px] mx-auto px-[20px] md:px-[40px] lg:px-[64px]'
// カード：白地・薄い枠1px・角丸6px（お問い合わせボタン・目印の丸みとそろえる。2026/12 修正依頼④ 1）・影なし。押せるカードはマウスを乗せると背景がグレー
export const CARD = 'bg-white border border-[#DDDCD6] rounded-[6px]'
// カードの中の写真の角丸（カードより少し小さく）
export const CARD_PHOTO = 'rounded-[4px]'
export const CARD_HOVER = 'transition-colors hover:bg-[#f2f0ea]'
// 文字だけの一覧の行の間の線（中身の幅だけ）
export const ROW_RULE = 'border-[#DDDCD6]'
// 本文
export const BODY = 'font-sans text-[14px] md:text-[16px] font-medium text-[#333] leading-[2]'
