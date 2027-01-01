import java.nio.charset.StandardCharsets;import java.nio.file.*;import java.security.*;import java.util.*;import java.util.zip.*;
/**
 * Builds the packwiz update folder. Args: reference zip (v5.0), source folder, repo folder, version, [rollback].
 * Source = the minecraft folder, or with "rollback" the content of an older commit.
 * packwiz DELETES a file that leaves the index, so a file listed once stays listed (listed.txt), with its v5.0 content when the source has no other.
 */
public class MakeUpdate{
 static final List<String> OK=List.of("kubejs/","config/ftbquests/","config/gt_shanhai/","mods/gtl-ultimate-fixes-","mods/gtl-english-","mods/spark-1.10.53-forge.jar","mods/observable-4.4.2.jar","config/observable.json","NOTE.md");
 static boolean ok(String n){return OK.stream().anyMatch(n::startsWith);}
 static String sha(byte[] b)throws Exception{return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(b));}
 public static void main(String[] a)throws Exception{Path W=Path.of(a[1]),R=Path.of(a[2]);boolean back=a.length>4&&a[4].equals("rollback");var out=new TreeMap<String,byte[]>();var skip=new ArrayList<String>();Path L=R.resolve("listed.txt");var ever=new TreeSet<String>();if(Files.exists(L))for(var l:Files.readAllLines(L))if(!l.isBlank())ever.add(l);
  try(var zf=new ZipFile(a[0])){var z=new HashMap<String,ZipEntry>();zf.stream().filter(e->!e.isDirectory()).forEach(e->{int i=e.getName().indexOf("minecraft/");if(i>=0)z.put(e.getName().substring(i+10),e);});
   var seen=new HashSet<String>();
   try(var s=Files.walk(W)){for(var p:(Iterable<Path>)s.filter(Files::isRegularFile)::iterator){String n=W.relativize(p).toString().replace('\\','/');if(n.startsWith(".git/"))continue;seen.add(n);var e=z.get(n);
    if(!ever.contains(n)&&e!=null&&e.getSize()==Files.size(p)){var c=new CRC32();try(var in=new CheckedInputStream(Files.newInputStream(p),c)){in.transferTo(java.io.OutputStream.nullOutputStream());}if(c.getValue()==e.getCrc())continue;}
    if(!ok(n)){skip.add(n);continue;}out.put(n,Files.readAllBytes(p));}}
   if(!back){var gone=new TreeSet<String>();for(var n:z.keySet())if(!seen.contains(n))gone.add(n);if(!gone.isEmpty())throw new Exception("removed since the zip, players would keep them: "+gone);}
   for(var n:ever)if(!out.containsKey(n)&&z.containsKey(n))out.put(n,zf.getInputStream(z.get(n)).readAllBytes());}
  if(!back){var pv=W.resolve("kubejs/config/pack_version.json");if(Files.exists(pv)&&!Files.readString(pv).contains("\""+a[3]+"\""))throw new Exception("pack_version.json does not say "+a[3]);}
  ever.addAll(out.keySet());
  for(var d:List.of("kubejs","config","mods"))if(Files.exists(R.resolve(d)))try(var s=Files.walk(R.resolve(d))){for(var p:s.sorted(Comparator.reverseOrder()).toList())Files.delete(p);}
  var x=new StringBuilder("hash-format = \"sha256\"\n");
  for(var e:out.entrySet()){Path t=R.resolve(e.getKey());if(t.getParent()!=null)Files.createDirectories(t.getParent());Files.write(t,e.getValue());x.append("\n[[files]]\nfile = \""+e.getKey()+"\"\nhash = \""+sha(e.getValue())+"\"\n");}
  byte[] ix=x.toString().getBytes(StandardCharsets.UTF_8);Files.write(R.resolve("index.toml"),ix);Files.writeString(L,String.join("\n",ever)+"\n");
  Files.writeString(R.resolve("pack.toml"),"name = \"GTL-Ultimate-EN\"\nversion = \""+a[3]+"\"\npack-format = \"packwiz:1.1.0\"\n\n[index]\nfile = \"index.toml\"\nhash-format = \"sha256\"\nhash = \""+sha(ix)+"\"\n\n[versions]\nforge = \"47.4.16\"\nminecraft = \"1.20.1\"\n");
  System.out.println(a[3]+": "+out.size()+" files, listed once: "+ever.size()+", left out: "+skip);}}
