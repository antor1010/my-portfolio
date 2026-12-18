import {
  SiWireshark, SiMetasploit, SiBurpsuite, SiOwasp, SiGit, SiHashcat, SiPython, SiC, SiJavascript,
  SiGnubash, SiMysql, SiKalilinux, SiArchlinux, SiUbuntu, SiTryhackme, SiHackthebox, SiHackerrank,
  SiGeeksforgeeks, SiLeetcode, SiLinux, SiCss,
} from './svgIcons'
import {
  FaLinkedin, FaGithub, FaFacebook, FaInstagram, FaXTwitter, FaWhatsapp, FaDiscord, FaYoutube,
  FaWindows, FaJava, FaHtml5, FaNetworkWired, FaKey, FaSyringe, FaLink,
} from './svgIcons'

// [regex, Icon, brand color]. Upor theke niche match kore, prothom ta nibe.
const RULES = [
  // accounts
  [/github/i, FaGithub, '#e6edf3'],
  [/linkedin/i, FaLinkedin, '#5aa9f0'],
  [/facebook/i, FaFacebook, '#5b8def'],
  [/instagram/i, FaInstagram, '#f06292'],
  [/twitter|^x$/i, FaXTwitter, '#e6edf3'],
  [/whatsapp/i, FaWhatsapp, '#4ade80'],
  [/discord/i, FaDiscord, '#8b9bff'],
  [/youtube/i, FaYoutube, '#ff5f56'],
  [/tryhackme/i, SiTryhackme, '#ff6b6b'],
  [/hackthebox/i, SiHackthebox, '#9fef00'],
  [/hackerrank/i, SiHackerrank, '#2ec866'],
  [/leetcode/i, SiLeetcode, '#ffa116'],
  [/geeksforgeeks/i, SiGeeksforgeeks, '#2f8d46'],
  // tools
  [/wireshark/i, SiWireshark, '#4aa3df'],
  [/nmap/i, FaNetworkWired, '#6ec1ff'],
  [/metasploit/i, SiMetasploit, '#4aa3df'],
  [/burp/i, SiBurpsuite, '#ff6633'],
  [/owasp|zap/i, SiOwasp, '#5aa9f0'],
  [/^git$/i, SiGit, '#f05133'],
  [/john/i, FaKey, '#ffd866'],
  [/sqlmap/i, FaSyringe, '#ff8a84'],
  [/hashcat/i, SiHashcat, '#ff9f43'],
  // languages
  [/python/i, SiPython, '#ffd43b'],
  [/^c$/i, SiC, '#6c9ef8'],
  [/java$/i, FaJava, '#f89820'],
  [/html/i, FaHtml5, '#e44d26'],
  [/css/i, SiCss, '#4aa3df'],
  [/javascript/i, SiJavascript, '#f7df1e'],
  [/bash/i, SiGnubash, '#8be28b'],
  [/mysql/i, SiMysql, '#4aa3df'],
  // OS
  [/^linux/i, SiLinux, '#ffd866'],
  [/kali/i, SiKalilinux, '#4aa3df'],
  [/arch/i, SiArchlinux, '#1793d1'],
  [/ubuntu/i, SiUbuntu, '#ff7a45'],
  [/windows/i, FaWindows, '#4aa3df'],
]

export function brand(name = '') {
  const r = RULES.find(([re]) => re.test(name.trim()))
  return r ? { Icon: r[1], color: r[2] } : { Icon: FaLink, color: '#9aa4b2' }
}

export function BrandIcon({ name, size = 18 }) {
  const { Icon, color } = brand(name)
  return <Icon size={size} color={color} aria-hidden="true" />
}
