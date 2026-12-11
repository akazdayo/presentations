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

<!--3. でも、そのアイデアってそのコンテスト終わっても続けたい？-->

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

# かく言う私の好きなこと

<script setup>
const desc = ["ソフトウェアを再現性のある状態でビルドを行えるパッケージビルダ", "所有者が存在しないSNS", "誰でも開発に参加できて、ソースコードが公開されているプロジェクト"]

</script>

<v-clicks>

<FocusClicks>

- Nix
- 分散SNS
- OSS

<template #focus="{ Content, index }">
<span class="text-color-red"><component :is="Content" /> <br/>👈 {{desc[index-1]}}</span>
</template>

</FocusClicks>

</v-clicks>

---
layout: fact
---

私が今一番大好きなプロジェクトについて話します

---

# Nixについて

- Nixはソフトウェアをビルドするためのビルド環境である (注釈1)
- Nixを利用したNixOSでは、プログラムをインストールするためにNixを使用する。
- そのため、NixOSでは、全てのプログラムをビルドする必要性が発生する。

<!--
ビルドとは何かが伝わらないと思うので、注釈を追加する
-->

---

# Nixの課題

であるため、Nixは

---
layout: statement
---

# 私には、大好きなツールがあります。

---
layout: statement
---

# それが、Nixです。

---
layout: statement
---

# 私にとっては、世界一かわいいNix。

子供みたいなものだと思っています

---
layout: statement
---

# 今日は、その好きなところを話します。

---

# 私が惹かれたNixさんの良いところ

1. ビルドが再現できる
2. 再現性から生まれる無限の面白さ

---

## 例えば、こんな世界観をNixが秘めてるとしたら？

- 時間を越える面白さ

<v-click>
<span class="text-red">50年前のプログラムでも正しくビルドを行える</span>
</v-click>

- 環境、場所を越える面白さ

<v-click>
<span class="text-red">
例え違う環境でも、違う場所でも、
全く同じ成果物をビルドできる。<span class="text-gray text-base">(ハッシュが一致するということ)</span>
</span>
</v-click>

<!--
> 時間を越える面白さ

とは、外部ネットワークに依存したパッケージが
後から内容が変更されても、それに気づくことができる。

> 環境、場所を越える面白さ

とは、例え違う環境でも、違う場所でも、
ビルドが成功すれば同じハッシュの成果物をビルドできる。
-->

---

# Nixの課題

- 毎回ビルドするのがダルい!!
- できるなら、誰かが既にビルドした内容を再利用したい!
- でも、それをやるには、ソースコードとビルド成果物を暗号で紐付ける必要がある (注釈)

---

# それを解決していく!

---
layout: fact
---

Intel TDXの環境を使ってビルドを証明可能にすれば良いのか!!

---
layout: center
---

<img src="./assets/intel-tdx-measured-boot.svg" alt="Intel TDXのMeasured Bootと計測値の検証" style="width: 620px; max-height: 490px; max-width: 100%; margin: auto" />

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
