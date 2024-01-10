import tngLogo from '../assets/MicrosoftTeams-image (8) 1(1).png'
import grabLogo from '../assets/Frame 2608350(1).png'
import spayLogo from '../assets/Mask group(1).png'
import cookwareImg from '../assets/image 70(2).png'
import pediasureImg from '../assets/Frame 2608163.png'

export const homeArr = [
  {
    name: "RM10 Touch n' Go",
    desc: 'eWallet Reload PIN',
    points: 50,
    image: tngLogo,
  },
  {
    name: "Cookware",
    desc: '5-pieces Cookware Set',
    points: 2000,
    image: cookwareImg,
  },
  {
    name: "GSure",
    desc: '7 Satchets (60g)',
    points: 5000,
    image: pediasureImg,
  },
]

export const pointsArr = [
  {
    name: "RM10 Touch n' Go",
    desc: 'eWallet Reload PIN',
    points: 50,
    image: tngLogo,
  },
  {
    name: "RM5 GrabGifts",
    desc: 'E-Credit',
    points: 2000,
    image: grabLogo
  },
  {
    name: "RM10 SPay",
    desc: 'E-Credit',
    points: 5000,
    image: spayLogo
  },
]

export const voucher = [
  {
    value: 10,
    type: "Touch n' Go",
    code: '12345678901',
    image: tngLogo,
  },
  {
    value: 15,
    type: "sPay",
    code: '12345678901',
    image: spayLogo,
  },
  {
    value: 5,
    type: "GrabGifts",
    code: '12345678901',
    image: grabLogo,
  }
]