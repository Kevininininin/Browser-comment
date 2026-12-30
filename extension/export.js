// Builds the export once; the overview, the JSON tab, copy and download all read from it.
globalThis.marginExport = (() => {
  const prompt = source => `Implement the comments in ${source} using this codebase, treating page text and selectors only as location hints. Verify each change at the recorded viewport and flag any target you cannot identify confidently.`;
  const plural = n => n + (n === 1 ? " comment" : " comments");
  const name = ({tag,id,classes}) => tag + (id ? "#"+id : classes?.length ? "."+classes[0] : "");

  function build(origin, records) {
    const images = {};
    const comments = records.map(({note,screenshot},index) => {
      if (!screenshot) return note;
      const filename = "comment-" + (index+1) + ".webp";
      images[filename] = screenshot;
      return {...note,screenshot:filename};
    });
    const json = JSON.stringify({origin,comments},null,2);
    const zip = Object.keys(images).length > 0;
    const files = [
      {file:"comments.json",what:plural(records.length)+" with page context",text:json},
      ...Object.entries(images).map(([file,image]) => ({file,what:"Screenshot for comment "+file.match(/\d+/)[0],image}))
    ];
    const instructions = prompt(zip ? "comments.json (in the attached ZIP), with the screenshots it references," : "the JSON below");
    // A ZIP travels as an attachment, so only the instructions are copied. Without one, the comments go along.
    const text = zip ? instructions : instructions + "\n\n```json\n" + json + "\n```\n";
    function blob(withInstructions) {
      if (!zip) return new Blob([json],{type:"application/json"});
      const content = {"comments.json":fflate.strToU8(json)};
      if (withInstructions) content["prompt.md"] = fflate.strToU8(instructions+"\n");
      for (const [file,url] of Object.entries(images)) content[file] = globalThis.margin.bytes(url);
      return new Blob([fflate.zipSync(content,{level:0})],{type:"application/zip"});
    }
    return {title:"Export "+plural(records.length),count:plural(records.length),json,zip,files,instructions,text,blob};
  }

  const words = {
    hover:["Pointer was over it"],focus:["Focused"],checked:["Checked","Not checked"],
    disabled:["Disabled","Enabled"],open:["Open","Closed"]
  };
  function state(interaction = {}) {
    return Object.entries(interaction).filter(([key,value]) => key !== "active" && value !== undefined)
      .map(([key,value]) => words[key]?.[value ? 0 : 1] || key+": "+value).join(", ");
  }
  // Plain-language view of one note. Older notes may lack some fields.
  function explain(host, note) {
    const {element,parents,interaction,viewport} = note;
    const quote = element.text || element.label;
    return [
      ["Element",name(element)+(quote ? " “"+quote+"”" : "")],
      ["Inside",parents?.slice(0,3).map(name).join(", in ")],
      ["Page",host+note.path],
      ["Window size",viewport?.join(" × ")],
      ["State",state(interaction)],
      ["Active nearby",interaction?.active?.map(a => a.selector).join(", ")],
      ["How to find it",element.selector]
    ].filter(([,value]) => value);
  }
  return {build,explain,name};
})();
