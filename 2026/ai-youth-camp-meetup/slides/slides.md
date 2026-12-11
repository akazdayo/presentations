---
theme: default
title: "ai-youth-camp"
fonts:
  sans: Noto Sans JP
drawings:
  persist: false
---

# ai-youth-camp

2024年度TeensAICamp修了生 野田蒼馬

---
src: ../../../shared/components/slidev/self-introduction.md
class: self-introduction
---

---

# 私の経歴

<span/>

2024年度:

- **TeensAICamp 修了**
- Garage Challengeとか

2025年度:

- **未踏ジュニア スーパークリエータ**
- Hack 1 グランプリ 日テレ賞受賞
- 技育博2025 Vol. 5 2件受賞

---

2026年度:

- **SecHack365 採択**
- 西澤育英基金 2026年度採択
- セキュリティ・キャンプ2026ミニ（愛知開催）

---
layout: fact
---

# 私の価値観

<v-click>
  <span class="text-color-red bold">好きなことをやろう!</span>
</v-click>

---

# コンテストとか

<FocusClicks>

1. 例えばテーマが「地球温暖化」
2. 地球温暖化に超沿ってるアイデアを発案!
3. でも、そのアイデアってそのコンテスト終わっても続けたい？

<template #focus="{ Content, index }">
<span class="text-color-red"><component :is="Content" /> 👈 </span>
</template>

</FocusClicks>

<br/>

<v-click>

### <span class="text-color-red"> そのアイデアは「あなた」である必要があるのか </span>

</v-click>

---
layout: fact
---

## 「自分」を付加価値にしよう!

<v-clicks>

自分の好き💫をテーマに無理矢理合わせよう!

</v-clicks>

---

# 私の考え方

<FocusClicks>

1. 面白いって自慢したくなる好きなアイデアを考える
2. コンテストのテーマに無理矢理合わせる。

<template #focus="{ Content, index }">
<span class="text-color-red"><component :is="Content" /> 👈 </span>
</template>

</FocusClicks>

**例えば**

<FocusClicks>

1. 私の大好きなオタクな技術を使いたい!
2. 技術の組み合わせからアイデアを発想
3. テーマに合わないけど、これ好きなんだよな...
4. 適当な理由付けて、重要性を主張しよ!

<template #focus="{ Content, index }">
<span class="text-color-red"><component :is="Content" /> 👈 </span>
</template>

</FocusClicks>

---
layout: fact
---

# かく言う私の好きなこと

---

# 私の好きなこと

<script setup>
const desc = ["自分の書いた指示が解釈された動いているのが気持ち良い", "所有者のマシンを信頼せずとも、外部から状態を検証して環境を信頼することができる", "中央で管理する存在が無くても、みんなが独立して行動して価値を生みだすことに面白さがあると思う。", "世界がかわいい!✨✨✨✨✨✨"]

</script>

<v-clicks>

<FocusClicks>

- ソフトウェア技術
- Trusted Computing(セキュリティ)
- 分散ネットワーク (ビットコインの技術とか)
- VR

<template #focus="{ Content, index }">
<span class="text-color-red"><component :is="Content" /> <br/>👈 {{desc[index-1]}}</span>
</template>

</FocusClicks>

<div>
<br/>

- test
- b

</div>

</v-clicks>

---

<img class="object-contain" src="./assets/美しいコード美術館/2.webp"/>

---

<img class="object-contain" src="./assets/美しいコード美術館/4.webp"/>

---

# 組み合わせ

- <span class="text-color-red">ソフトウェア技術</span>
- Trusted Computing(セキュリティ)
- 分散ネットワーク (ビットコインの技術とか)
- <span class="text-color-red">VR</span>

---

# ai-youth-camp rewrite

2024年度TeensAICamp修了生 野田蒼馬

---
src: ../../../shared/components/slidev/self-introduction.md
class: self-introduction
---

## Teens AI Campで学んだこと

- チーム開発？
-

---

## その後の活動

- 未踏ジュニア
- SecHack
  とか...

---

## 作っているもの(分かりやすい例)

- 技術本を書いてみたり
- 美少女ゲーム風の字幕をVR SNS上に実装してみたり
- ドット絵変換のアルゴリズムを実装してみたり

<div style="display: flex; align-items: center; gap: 1rem">
  <img src="./assets/techbook.png" class="object-contain" style="max-height: 300px"/>
  <span>← これ本！</span>
</div>

---

## 本

- 好きな技術についてただ語るだけの合同誌!
-

---

## MiSideの字幕、めっちゃ良くないですか？

<img src="./assets/miside.png" alt="MiSideの字幕演出" class="mx-auto mt-4 h-85 max-w-full object-contain" />

<p class="text-center font-bold">これ、VRChatでも使いたい！</p>

<!--
動画に差し変える。YouTubeのうめこみしましゅ
-->

---

<img src="./assets/miside-diagram.png" alt="MiSideの字幕の仕組み" class="absolute inset-0 h-full w-full object-contain" />

---

## そもそも文字が送れない！

<div class="mt-20 grid grid-cols-[1fr_8rem_1fr] items-center text-center">
  <div class="rounded-xl border border-gray-400 p-6">
    <strong>自作アプリ</strong>
    <div class="text-2xl">「こんにちは」</div>
  </div>
  <div class="relative grid place-items-center">
    <div class="absolute inset-x-0 border-t-2 border-dashed border-red-500"></div>
    <span class="z-1 grid h-12 w-12 place-items-center rounded-full bg-red-600 text-white">×</span>
  </div>
  <div class="rounded-xl border border-gray-400 p-6">
    <strong>VRChat</strong>
    <div class="text-2xl">文字列を渡せない</div>
  </div>
</div>

<p class="mt-16 text-center font-bold">文字を1文字ずつ数字に変えて送ることに。</p>

---

## 「いいね」が送れない。

<div class="mt-10 grid grid-cols-3 gap-3 text-center">
  <div class="rounded-xl border border-gray-400 p-4">
    <strong>い</strong>
    <div class="text-xl">↓</div>
    <div class="font-mono">12356</div>
    <div class="mt-1 text-xl text-green-700">表示！</div>
  </div>
  <div class="rounded-xl border border-red-400 p-4">
    <strong>い</strong>
    <div class="text-xl">↓</div>
    <div class="font-mono">12356</div>
    <div class="mt-1 text-xl text-red-700">値が変わってないから<br/>気づけない...!</div>
  </div>
  <div class="rounded-xl border border-gray-400 p-4">
    <strong>ね</strong>
    <div class="text-xl">↓</div>
    <div class="font-mono">12397</div>
    <div class="mt-1 text-xl text-green-700">表示！</div>
  </div>
</div>

<div class="mt-7 text-center">
  <div class="text-xl">表示結果</div>
  <strong>「いね」</strong>
</div>

<!--
ここではUnicodeのコードポイントをそのまま数値として送ります。同じ文字を連続で送ると値が変わらないので、新しい入力として検知できません。そこで1文字送るたびに更新番号を変えることにしました。
-->

---

## 文字と更新番号を、たった3バイトに詰め込む。

<div class="mt-12 grid grid-cols-3 gap-3 text-center">
  <div v-for="byte in 3" :key="byte">
    <div class="mb-2 text-xl">1 byte</div>
    <div class="grid grid-cols-8 gap-1" aria-hidden="true">
      <div v-for="bit in 8" :key="bit" class="h-14 rounded" :class="byte === 3 && bit > 5 ? 'bg-amber-500' : 'bg-blue-600'"></div>
    </div>
  </div>
</div>

<div class="mt-3 grid grid-cols-[21fr_3fr] gap-2 text-center font-bold">
  <div class="border-t-2 border-blue-600 pt-2 text-2xl text-blue-700">文字の情報 · 21 bit</div>
  <div class="border-t-2 border-amber-500 pt-2 text-lg text-amber-800">3 bit<br />更新番号</div>
</div>
