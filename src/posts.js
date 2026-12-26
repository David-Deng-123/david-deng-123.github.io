const files = import.meta.glob('./posts/*.md', {eager:true});
export const posts = Object.entries(files)
  .filter(([,p]) => !p.frontmatter.draft)
  .map(([path,p]) => ({slug:path.split('/').pop().slice(0,-3), ...p.frontmatter, Content:p.Content}))
  .sort((a,b) => Date.parse(b.date)-Date.parse(a.date));
