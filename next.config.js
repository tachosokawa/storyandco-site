/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.microcms-assets.io',
      },
      {
        protocol: 'https',
        hostname: 'files.microcms-assets.io',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // 2026-12 TOP改修：事業の一覧ページと採用ページを廃止
      { source: '/service', destination: '/#business', permanent: true },
      // SDGs推進支援のページは廃止し、NewMakeへ（2026/12/4 修正依頼②）
      { source: '/service/sdgs', destination: '/service/newmake', permanent: true },
      { source: '/recruit', destination: 'https://www.wantedly.com/companies/storyandco', permanent: true },
      // 事例の旧い区分の一覧は廃止し、事例一覧へ（2026/12 修正依頼⑤ 15）
      { source: '/cases/category/:path*', destination: '/cases', permanent: true },
      // 旧WordPressの記事（/our-story/〜）。対応表（Drive「旧URL our-story 一覧」）のとおり。表にないものは /news へ（2026/12 修正依頼⑤ 27）
      { source: '/our-story/omotesando/support@storyandco.co', destination: '/contact', statusCode: 301 },
      { source: '/our-story/asakusa2/support@storyandco.co', destination: '/contact', statusCode: 301 },
      { source: '/our-story/crafco_pr', destination: '/news/b526rfq50a4', statusCode: 301 },
      { source: '/our-story/kamiyacho/support@storyandco.co', destination: '/contact', statusCode: 301 },
      { source: '/our-story/lamire', destination: '/news/6aa1exrs_z', statusCode: 301 },
      { source: '/our-story/newmakelabo', destination: '/news/d5e2x89zbqor', statusCode: 301 },
      { source: '/our-story/aete', destination: '/news/0k0cs8pllm', statusCode: 301 },
      { source: '/our-story/inaricho/support@storyandco.co', destination: '/contact', statusCode: 301 },
      { source: '/our-story/inaricho2/support@storyandco.co', destination: '/contact', statusCode: 301 },
      { source: '/our-story/missoni', destination: '/news/pfh0zqaq3', statusCode: 301 },
      { source: '/our-story/nagoya_firedepartment/_wp_link_placeholder', destination: '/contact', statusCode: 301 },
      { source: '/our-story/newmake-media', destination: '/news/s71ya_bwtj', statusCode: 301 },
      { source: '/our-story/nm100s', destination: '/news/1wi8oyzt82x', statusCode: 301 },
      { source: '/our-story/ouiou', destination: '/news/xh6itrozv2', statusCode: 301 },
      { source: '/our-story/sapporo1/support@storyandco.co', destination: '/contact', statusCode: 301 },
      { source: '/our-story', destination: '/news', statusCode: 301 },
      { source: '/our-story/:path*', destination: '/news', statusCode: 301 },
      { source: '/category/our-story', destination: '/news', statusCode: 301 },
      // Old STUDIO URLs → New Next.js URLs (301 permanent redirects)
      { source: '/home', destination: '/', permanent: true },
      { source: '/home/', destination: '/', permanent: true },
      { source: '/project', destination: '/cases', permanent: true },
      { source: '/project/category/:slug', destination: '/cases', permanent: true },
      { source: '/project/:slug', destination: '/cases', permanent: true },
      { source: '/inquiry', destination: '/contact', permanent: true },
      { source: '/inquiry/:slug', destination: '/contact', permanent: true },
      { source: '/policy', destination: '/privacy', permanent: true },
      { source: '/news/notice', destination: '/news', permanent: true },
      { source: '/news/media', destination: '/news', permanent: true },
      { source: '/news/event', destination: '/news', permanent: true },
      { source: '/news/category/:slug', destination: '/news', permanent: true },
      // Old service URLs with different slugs
      { source: '/service/new-make', destination: '/service/newmake', permanent: true },
      { source: '/service/towernohour', destination: '/', permanent: true },
      // Old service URL variants
      { source: '/service/and-story', destination: '/service/andstory', permanent: true },
      // Old STUDIO news URLs (IDs don't match new microCMS IDs)
      { source: '/news/pr', destination: '/news', permanent: true },
      { source: '/news/pr001', destination: '/news', permanent: true },
      { source: '/news/post-:id', destination: '/news', permanent: true },
      { source: '/news/tokyometro', destination: '/news', permanent: true },
      { source: '/news/lifefood', destination: '/news', permanent: true },
      // Deleted/unpublished microCMS articles → redirect to news list
      { source: '/news/fhquIl7h', destination: '/news', permanent: true },
      { source: '/news/D58FhYPK', destination: '/news', permanent: true },
      { source: '/news/xgO9ESFu', destination: '/news', permanent: true },
      { source: '/news/UtXwyC6u', destination: '/news', permanent: true },
      { source: '/news/aete', destination: '/news', permanent: true },
      { source: '/news/VHwOTLOt', destination: '/news', permanent: true },
      { source: '/news/jhRiHCon', destination: '/news', permanent: true },
      { source: '/news/gxo7g4aE', destination: '/news', permanent: true },
      // 2026-06 Search Consoleの404（削除済みニュース記事）一括対応 → /news
      { source: '/news/dpJSFUka', destination: '/news', permanent: true },
      { source: '/news/uQvNMf00', destination: '/news', permanent: true },
      { source: '/news/nm100s', destination: '/news', permanent: true },
      { source: '/news/5wrstcwV', destination: '/news', permanent: true },
      { source: '/news/ouiou', destination: '/news', permanent: true },
      { source: '/news/1krT1j2B', destination: '/news', permanent: true },
      { source: '/news/yANCU8Ia', destination: '/news', permanent: true },
      { source: '/news/yANCU8la', destination: '/news', permanent: true },
      { source: '/news/X-GPXFDo', destination: '/news', permanent: true },
      { source: '/news/newmakelabo', destination: '/news', permanent: true },
      { source: '/news/nhkworld', destination: '/news', permanent: true },
      { source: '/news/XZlvLD-L', destination: '/news', permanent: true },
      { source: '/news/tNLaIu17', destination: '/news', permanent: true },
      { source: '/news/ucafesoragooddesign', destination: '/news', permanent: true },
      { source: '/news/6TarrcNM', destination: '/news', permanent: true },
      { source: '/news/3U_TT0NT', destination: '/news', permanent: true },
      { source: '/news/yMqz1iwM', destination: '/news', permanent: true },
      { source: '/news/_Fe2EhlE', destination: '/news', permanent: true },
      { source: '/news/F1tcanAS', destination: '/news', permanent: true },
      { source: '/news/I59ZD0Zq', destination: '/news', permanent: true },
      { source: '/news/Hvfhh-f7', destination: '/news', permanent: true },
    ]
  },
}

module.exports = nextConfig
