CMS.registerEditorComponent({
  id: "youtube",
  label: "YouTube video",
  icon: "smart_display",
  fields: [
    { name: "id", label: "Video ID", hint: "The part after v= in the video's address" },
    { name: "title", label: "Title" },
  ],
  pattern: /^!\[(?<title>[^\]]*)\]\(https:\/\/www\.youtube\.com\/watch\?v=(?<id>[\w-]+)\)$/m,
  toBlock: ({ id, title }) => `![${title}](https://www.youtube.com/watch?v=${id})`,
  toPreview: ({ id, title }) => `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="${title}">`,
});
