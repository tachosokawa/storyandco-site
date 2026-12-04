export default function HeroSection() {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden pb-[27px] md:pb-0">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 rounded-full bg-[#00B8CC] blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 rounded-full bg-[#8B5CF6] blur-3xl" />
      </div>
      <div className="relative pt-[110px] w-full pt-16 md:pt-32 lg:pt-[224px] md:px-6 lg:px-[40px]">
        <h1 className="font-sans text-[min(13vw,56px)] sm:text-[64px] md:text-[80px] lg:text-[120px] xl:text-[140px] font-bold text-[#2d2a24] leading-[1.05] tracking-[-0.06em] sm:tracking-[-0.04em] text-right px-6 md:px-0">
          体験を、<br />バトンにする。
        </h1>
        <h2 className="font-poppins text-[28px] sm:text-[36px] md:text-[48px] lg:text-[72px] xl:text-[88px] [-webkit-text-stroke:1px_#2d2a24] md:[-webkit-text-stroke:2px_#2d2a24] font-semibold leading-[100%] tracking-[-0.02em] text-right mt-4 md:mt-6 px-6 md:px-0 -translate-x-[22px] sm:-translate-x-[28px] md:-translate-x-[40px] lg:-translate-x-[60px] xl:-translate-x-[70px]">
          <span id="hero-pass1">P</span>
          <span id="hero-pass2">a</span>
          <span id="hero-pass3">s</span>
          <span id="hero-pass4">s </span>
          <span id="hero-pass5">i</span>
          <span id="hero-pass6">t </span>
          <span id="hero-pass7">o</span>
          <span id="hero-pass8">n</span>
          <span id="hero-pass9">.</span>
        </h2>
      </div>
      <div className="relative w-full px-6 md:px-6 lg:px-[40px] mt-10 md:mt-14 lg:mt-[72px] pb-12 md:pb-16 lg:pb-[80px] flex justify-end">
        <p className="font-sans font-bold text-[14px] md:text-[18px] lg:text-[20px] text-[#2d2a24] tracking-[0.04em] max-w-[760px]" style={{ lineHeight: '2' }}>
          刺繍とお直しの店「PATCH&amp;PLAY」と、1,600名以上のクリエイターコミュニティ「NewMake」を自社で運営。そこで培ったノウハウを活かして、企業・自治体の体験づくりを企画から運営まで担います。
        </p>
      </div>
    </section>
  )
}
