/**
 * isMobile —— ismobilejs v0.4.0 的移植（对照 pixi.js 2837-2905+ 行）
 *
 * 通过 UA 嗅探设备类型；settings.SPRITE_MAX_TEXTURES 与 CAN_UPLOAD_SAME_BUFFER 依赖。
 */

const apple_phone = /iPhone/i
const apple_ipod = /iPod/i
const apple_tablet = /iPad/i
const android_phone = /(?=.*\bAndroid\b)(?=.*\bMobile\b)/i
const android_tablet = /Android/i
const amazon_phone = /(?=.*\bAndroid\b)(?=.*\bSD4930UR\b)/i
const amazon_tablet = /(?=.*\bAndroid\b)(?=.*\b(?:KFOT|KFTT|KFJWI|KFJWA|KFSOWI|KFTHWI|KFTHWA|KFAPWI|KFAPWA|KFARWI|KFASWI|KFSAWI|KFSAWA)\b)/i
const windows_phone = /IEMobile/i
const windows_tablet = /(?=.*\bWindows\b)(?=.*\bARM\b)/i
const other_blackberry = /BlackBerry/i
const other_blackberry_10 = /BB10/i
const other_opera = /Opera Mini/i
const other_chrome = /(CriOS|Chrome)(?=.*\bMobile\b)/i
const other_firefox = /(?=.*\bFirefox\b)(?=.*\bMobile\b)/i
const seven_inch = new RegExp(
  '(?:' + 'Nexus 7' + '|' + 'BNTV250' + '|' + 'Kindle Fire' + '|' + 'Silk' + '|' + 'GT-P1000' + ')',
  'i',
)

function match(regex: RegExp, userAgent: string): boolean {
  return regex.test(userAgent)
}

/** 设备信息形状 */
export interface IsMobile {
  apple: { phone: boolean; ipod: boolean; tablet: boolean; device: boolean }
  amazon: { phone: boolean; tablet: boolean; device: boolean }
  android: { phone: boolean; tablet: boolean; device: boolean }
  windows: { phone: boolean; tablet: boolean; device: boolean }
  other: { blackberry: boolean; blackberry10: boolean; opera: boolean; chrome: boolean; firefox: boolean; device: boolean }
  seven_inch: boolean
  any: boolean
  phone: boolean
  tablet: boolean
}

/** 构造设备信息（可传入 UA） */
export function IsMobileClass(this: IsMobile, userAgent?: string): void {
  let ua = userAgent || (typeof navigator !== 'undefined' ? navigator.userAgent : '')

  // 剥离 Facebook / Twitter 内嵌浏览器附加串
  let tmp = ua.split('[FBAN')

  if (typeof tmp[1] !== 'undefined') {
    ua = tmp[0]
  }

  tmp = ua.split('Twitter')
  if (typeof tmp[1] !== 'undefined') {
    ua = tmp[0]
  }

  this.apple = {
    phone: match(apple_phone, ua),
    ipod: match(apple_ipod, ua),
    tablet: !match(apple_phone, ua) && match(apple_tablet, ua),
    device: match(apple_phone, ua) || match(apple_ipod, ua) || match(apple_tablet, ua),
  }

  this.amazon = {
    phone: match(amazon_phone, ua),
    tablet: !match(amazon_phone, ua) && match(amazon_tablet, ua),
    device: match(amazon_phone, ua) || match(amazon_tablet, ua),
  }

  this.android = {
    phone: match(amazon_phone, ua) || match(android_phone, ua),
    tablet: !match(amazon_phone, ua) && !match(android_phone, ua) && (match(amazon_tablet, ua) || match(android_tablet, ua)),
    device:
      match(amazon_phone, ua) || match(amazon_tablet, ua) || match(android_phone, ua) || match(android_tablet, ua),
  }

  this.windows = {
    phone: match(windows_phone, ua),
    tablet: match(windows_tablet, ua),
    device: match(windows_phone, ua) || match(windows_tablet, ua),
  }

  this.other = {
    blackberry: match(other_blackberry, ua),
    blackberry10: match(other_blackberry_10, ua),
    opera: match(other_opera, ua),
    chrome: match(other_chrome, ua),
    firefox: match(other_firefox, ua),
    device:
      match(other_blackberry, ua) ||
      match(other_blackberry_10, ua) ||
      match(other_opera, ua) ||
      match(other_chrome, ua) ||
      match(other_firefox, ua),
  }

  this.seven_inch = match(seven_inch, ua)
  this.any = this.apple.device || this.android.device || this.windows.device || this.other.device || this.seven_inch
  this.phone = this.apple.phone || this.android.phone || this.windows.phone
  this.tablet = this.apple.tablet || this.android.tablet || this.windows.tablet
}

/** 默认实例（当前设备） */
export const isMobile: IsMobile = new (IsMobileClass as unknown as { new (ua?: string): IsMobile })()