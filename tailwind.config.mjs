import { iconsPlugin, getIconCollections } from '@egoist/tailwindcss-icons'

export default {
  plugins: [
    iconsPlugin({
      // Iconify 图标集合：默认推荐使用 lucide，mdi 作为补充
      collections: getIconCollections(['lucide']),
      // prefix: 'i', // 保持默认，避免与 weapp-tailwindcss 冲突
    }),
  ],
}
