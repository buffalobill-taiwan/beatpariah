// The code gives the color and word lengths, including punctuation in each word.
// The first SHA-256 hash identifies the answer in saved progress.
const answers = [
  {
    code: 'G8_9',
    hashes: [
      'e162bb1671b87dbbb5014e98702d58fd8f3f0e93872d7b13ee79b104febc41fb',
      '0d2f8f535446c671abe3e867af0aa5e775ba660a6a130c265cf8593f3ff930db',
      'a8626a8fc12438f21c3c13d3958c032aeb4b8cd8f7c7ba589cef47edda271dd6',
    ],
  },
  {
    code: 'U5_11',
    hashes: [
      'f3f1850afb03cc95011d6ab388d6c55a339068e21cb40761576c628cc1b51a97',
      'd7aed2daf7a96629ba73eaec04eec00ed6cc65d1030ca4dddd0c3279eabc6260',
      '85981e060db7fdaf5d1a87d9a9a5709834ec9c865c33c7c54a0388819b7eb883',
    ],
  },
  {
    code: 'B7_2_6',
    hashes: [
      'fd0281dd2cb53fb8849cdf23ce4b22c59fdc6c8c6c3f482fe0f79e9182d1ed4e',
      '6b44db5d8eefbc2980652aeca391a71063fd5b2fc1adb36b905e97ddc85aed11',
      'f69888f4ee357237af6ba82e16d08a591e5b0dc04ebce130d4b226e279bf43e0',
      '82bf578bad7535deee43e63d34c465c06600b1d6b6218c4f1a9ae4be4e4f2ce1',
    ],
  },
  {
    code: 'U8_6',
    hashes: [
      'a57712a775b5a07187ee39381f4b349acbdd4d6b6fc9e9e9ab2e9483075c8f14',
      '9952eb70942e2e5b4b0acccc0ee603d37f3a280d21395242975af0578e3815ff',
      '858886c01ac6d5f14ec60118eef77ab72a4714851a7fe88efa1ef63699047fa2',
    ],
  },
  {
    code: 'B6_2_6',
    hashes: [
      '6858c4b838745c7cae8c56f881da38495112cb87a45394d44c134ffd376ccbcd',
      '809add7f6d9a9f843cf1e287b43301d06d9171810939ba371c61b5154e3d058e',
      '2172c0c8362bc7264488bbde2675f28721c37ccdacb799bdbe1d340c35000d0a',
    ],
  },
  {
    code: 'G5_2_8',
    hashes: [
      '333e6ec0209c78299533a9bec3d1d559c4c40f71f7f7d7f59371e9b48a0633b6',
      '127371972d7c479c55be8c74bd203ded7d3dfabf287ed39c64dbd567def4fe98',
      '4c763f97a061a3bdab66b91c635dd7fb172e9e0ade15f32e54b2c599b441e361',
      '227e85bcd44bc492e9b8925b5e634d914e93ae9ee057fec8a710635b050826f5',
    ],
  },
  {
    code: 'B11_6',
    hashes: [
      '0024007167affa32146680f36efe96869b8fd3a4e63eec651e6c26de53467c37',
      'fd45386b03b0bdfd04a11679c73539268a10436f0e584dc1b026f091de6761b9',
      'c537988626b727950e9b3489fd02501b9bc8f01834d31b37d2624628dcf3762b',
    ],
  },
  {
    code: 'R4_4_7_6',
    hashes: [
      '3c784c971d45ef4ff1c79b9d0c4c98e33cfd0b4cdf50ed9341cbb08d93eff1cc',
      'f2f7f30ac2fd112d7fe547f2419a1994f73a9c6a1c16634fde08a560cf0f9fea',
      '7b6b213686591cd224d331a40ab440c4946d32ffdc6b56811b835a351df6c0d5',
    ],
  },
  {
    code: 'W5_7',
    hashes: [
      '7fb47f79b88d77e850864417285a23b293505f3f74ebc043ab46956adb28f5ea',
      '6d7c06dbdb69ac0b003ffc750b1481832b4ec265dd9495cf636beea0c2601067',
      'b17db4b690d32e26b88d2117142896a69759f55d362041f287a8bdfd35fb3460',
    ],
  },
  {
    code: 'R9_9',
    hashes: [
      'e1615f04ce95f102666ae3734bb137e6e5b3810392b95f4bf20b3be33d96c975',
      '1acc46acd81b94d9a88cf56fe229dd6392c0b6c6985af879b180a8e45643a3ec',
      '7fd2ef60a8f6b3635f8954eafa5d888d1b6c5ba8cc3714350bbb872953aa83e8',
    ],
  },
  {
    code: 'R8',
    hashes: [
      '2d9662f3da0fe4e8d7f49df571c63e172f25cee8924fd079faf593b8c7c8f1ae',
      'aba8ade218c1ddbccd9fe9bd4dc878265c2fe2ab67e2494b0e660ebae2ae16a7',
      '2abdc3bebfafac0b1220da898759e980238de71954d2fbdc6db026a9cb74c9cc',
    ],
  },
  {
    code: 'U4_5',
    hashes: [
      '864bf8dc66312d13da907911e2e7702328c8952874b5e350cff35496fca76bac',
      '6724ca123a46f4c5d344e2a2833a77f4e6cd91600de4d54925c7a8a42e5e4d8b',
    ],
  },
  {
    code: 'W7_9_8',
    hashes: [
      'b01ffd1a415a392a987f0698c449c61fbc3f7f24871e8b6e4441e09cdd1a6901',
      '34faa9cfb580eeeb2139f4df193ae03a973e9e25024e80ffc19d25126ab7979c',
      '5e2b5ae6c6659159cca51b9260ce3c220d0416629428a7c287e9635de7688073',
    ],
  },
  {
    code: 'G9_4',
    hashes: [
      'e5a124673a5845d7a4140a1ea4f6f6d1321b1b7001b7a7fe2182878c3d45c0bb',
      '6e6bacc1ab0180de6e96b7cfef0e81a0a8099e3cb0cf6a04964eeb2913859365',
      'dfaabe67a20360ea99e0b6b3e8fc2a4eceb214eba913a37bb81af463a8fbc5b3',
    ],
  },
  {
    code: 'G7_13',
    hashes: [
      '3af0125da17fa81f57d2606e9186cfa64075f58a4a2861bcae50d0662ac0455b',
      '636a1d3c8b6f0d46245310fe1d1289abd153acf392b0eb803dabf62fce10a5c4',
      '4aab48f0143c534e98b4cdaa96e05d9c8c45a574faaace3577008a0b2711ae07',
    ],
  },
  {
    code: 'W7_2_10',
    hashes: [
      'e75854ff9f8e76252f144f55ed43757c220435a124abfb2d552009390f38866f',
      '2ba0232075dab5fed1ef7288a223fe1cd6c8748716a942e0464223096c20fef6',
      '4a1f73f811bfea8a373a0a4f22188b9993e6131eaad20f2e4f62abb80afc79d5',
    ],
  },
  {
    code: 'B10_7',
    hashes: [
      'e0e3aa72cd21a187c11c3030f2c7156d8cea682dcc8e979e64c641a05f53f4b8',
      '6d902425a16c08a4070ff36de62c78dd6f1fc19d44abfddb2776b8a844533d00',
      '6ee2557e19aef2e5d076a59080da957e2c64a969f7060ba8bd9ebe8108857249',
    ],
  },
  {
    code: 'B8_8',
    hashes: [
      '2d7f4743118aef87590976ae7eaa9087f48fee5ab93f89fdd0b9cc52d6948eb6',
      '64fa4c11947a27a9141b6cbfca6b5e664e2c5aa98747d1e70cbbfe2bfbdbc1ec',
      'bb9b9010711b7c1fdc45ee0663af8732ae4c64fe099af4580ac2318a3282d1ac',
    ],
  },
];
