# FocusClicks

`v-clicks` と同様に要素や Markdown のリストを囲むと、クリックごとに一つずつ
フォーカスします。要素は常に表示され、フォーカス中の対象は `focus` スロットで
表示方法を変更できます。`Content` は対象の内容、`index` は 1 から始まる番号です。

```md
<FocusClicks>

- ひとつ目
- ふたつ目
- みっつ目

<template #focus="{ Content, index }">
  <span style="color: red"><component :is="Content" /> 👈 {{ index }}</span>
</template>

</FocusClicks>
```

リスト以外の場合、直下の要素それぞれが対象になります。最後の要素をフォーカスした
後は、別のクリックアニメーションに進むまで最後の対象がフォーカスされたままです。
対象の要素数は表示中に変更しないでください。
フォーカスの切り替え時には対象の内容が再生成されるため、入力欄などの状態は保持されません。
