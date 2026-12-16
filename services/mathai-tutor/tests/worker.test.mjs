import {test} from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const worker=await readFile(new URL("../src/worker.mjs",import.meta.url),"utf8");
const resources=await readFile(new URL("../src/resources.mjs",import.meta.url),"utf8");
// Test pure functions outside Cloudflare; no API calls, secrets or network.
const source=resources.replace("export const","const")+"\n"+worker.replace(/^import .*;\n/gm,"").replace("export class DailyQuota extends DurableObject","class DailyQuota extends class {}").replace(/export (function|async function)/g,"$1").replace("export default {fetch(request,env){return handle(request,env);}};","");
const {validate,extractAnswer,selectResources}=new Function(source+"\nreturn {validate,extractAnswer,selectResources};")();
const good={question:"What is fractional metric dimension?",attempt:"",mode:"guide",level:"undergraduate",topic:"fractionalmetric"};
test("valid request",()=>assert.ok(validate(good)));
test("invalid mode",()=>assert.equal(validate({...good,mode:"invalid"}),null));
test("oversized question",()=>assert.equal(validate({...good,question:"x".repeat(1801)}),null));
test("blank question",()=>assert.equal(validate({...good,question:" "}),null));
test("invalid level",()=>assert.equal(validate({...good,level:"constructor"}),null));
test("relevant lab context",()=>assert.ok(selectResources(good.question,good.topic).some(r=>r.id==="fractionalmetric")));
test("extract assistant output",()=>assert.equal(extractAnswer({output:[{type:"message",role:"assistant",content:[{type:"output_text",text:"Test"}]}]}),"Test"));
test("empty response",()=>assert.equal(extractAnswer({output:[]}),""));
