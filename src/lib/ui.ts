// 2026/12 デザインレギュレーション変更（線は欄の切れ目だけ全幅、中身は余白＋薄い枠のカードでまとめる）
// 欄の中身の幅と上下左右の余白：PC 64px／タブレット 56px・40px／スマホ 40px・20px
export const SECTION_INNER = 'max-w-[1280px] mx-auto px-[20px] md:px-[40px] lg:px-[64px] py-[40px] md:py-[56px] lg:py-[64px]'
// 欄の切れ目の全幅の線
export const SECTION_RULE = 'border-b border-[#2d2a24]'
// カード：白地・薄い枠1px・角丸8px・影なし。押せるカードはマウスを乗せると枠が濃くなる
export const CARD = 'bg-white border border-[#DDDCD6] rounded-lg transition-colors hover:border-[#2d2a24]'
// 一覧の行の間の線（中身の幅だけ）
export const ROW_RULE = 'border-[#E7E5DF]'
