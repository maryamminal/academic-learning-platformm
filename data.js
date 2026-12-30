const IMG=id=>`https://images.unsplash.com/photo-${id}?w=800&q=65`;
// question format: question|correct|wrong|wrong|wrong
const C=(id,title,cat,img,desc,lessons,quiz)=>({id,title,cat,img:IMG(img),desc,lessons:lessons.split(';').map(l=>l.split(':')),quiz});
const COURSES=[
C('math','Mathematics Mastery','STEM','1635070041078-e363dbe005cb','Strengthen analytical and problem-solving skills.',
'Percentages:A percentage is a part of 100. Example: 20% of 50 is 0.20 × 50 = 10.;Linear equations:Do the same to both sides. Example: 2x + 3 = 11, so x = 4.;Area:Rectangle area is length × width. Example: 5 × 3 = 15.',
['15% of 200 is|30|15|20|35','If 3x = 21, x is|7|6|8|18','Area of a 4 by 6 rectangle|24|10|20|48','7 × 8 =|56|54|48|64','Half of 3/4 is|3/8|3/2|1/4|6/4']),
C('english','English Communication','Language','1456513080510-7bf3a84b82f8','Improve speaking, writing, grammar and comprehension.',
'Subject–verb agreement:A singular subject takes a singular verb: She writes.;Tenses:Past tense tells what happened: I studied yesterday.;Clear writing:Put one idea in each sentence and cut extra words.',
['She ___ to school.|goes|go|going|gone','Past tense of "write"|wrote|writed|written|writes','Synonym of "rapid"|fast|slow|late|weak','Correct article: ___ hour|an|a|the a|no one','Opposite of "ancient"|modern|old|aged|historic']),
C('cs','Computer Science Fundamentals','STEM','1517694712202-14dd9538aa97','Learn programming, technology and digital skills.',
'Hardware and software:Hardware is the physical machine; software is the instructions it runs.;Variables:A variable names a value: let age = 20;;The web:HTML gives structure, CSS style and JavaScript behaviour.',
['CPU stands for|Central Processing Unit|Computer Power Unit|Central Print Unit|Core Program Utility','HTML is used for|Page structure|Databases|Image editing|Networking cables','Binary uses|0 and 1|0 to 9|A to F|1 and 2','Which is an input device?|Keyboard|Monitor|Speaker|Printer','A loop is used to|Repeat steps|Store files|Style text|Shut down']),
C('science','Science Excellence','STEM','1532094349884-543bc11b234d','Understand scientific concepts through engaging lessons.',
'Matter:Matter exists mainly as solid, liquid and gas.;Cells:The cell is the basic unit of life.;Force:A force can change an object’s speed, direction or shape.',
['Water boils at sea level at|100°C|90°C|50°C|120°C','Plants take in|Carbon dioxide|Helium|Neon|Argon','Unit of force|Newton|Joule|Watt|Volt','Basic unit of life|Cell|Atom|Organ|Tissue','Closest planet to the Sun|Mercury|Venus|Earth|Mars']),
C('gk','General Knowledge','General','1524995997946-a1c2e315a42f','Expand awareness and critical thinking.',
'World geography:Earth has seven continents and five oceans.;Checking sources:Compare at least two reliable sources before believing a claim.;Civics:Citizens have both rights and responsibilities.',
['Largest ocean|Pacific|Atlantic|Indian|Arctic','Capital of Pakistan|Islamabad|Lahore|Karachi|Rawalpindi','Number of continents|7|5|6|8','Longest day in the Northern Hemisphere is in|June|March|September|December','UN stands for|United Nations|Universal Network|United Notes|Union of Nature']),
C('career','Professional Development','Career','1552664730-d307ca884978','Learn skills that prepare students for careers.',
'CV basics:Keep it short, factual and suited to the role.;Time management:List tasks, rank them and work in focused blocks.;Interviews:Answer with a real example: situation, action, result.',
['A CV should be|Honest and concise|As long as possible|Full of slang|Copied','Before an interview you should|Research the employer|Arrive late|Skip preparing|Memorise nothing','SMART goals are|Specific and measurable|Secret|Random|Unlimited','Good teamwork needs|Clear communication|Silence|Blame|Rivalry','A professional email needs|A clear subject|All capitals|No greeting|Emojis only'])];
const IQ=[['Logical reasoning','All roses are flowers. This is a rose. So it is|a flower|a tree|not a plant|unknown'],['Pattern recognition','AB, CD, EF, ?|GH|FG|HI|EG'],['Number sequences','2, 6, 12, 20, ?|30|28|32|24'],['Analytical thinking','Ali is taller than Sara. Sara is taller than Omar. Shortest?|Omar|Sara|Ali|Cannot tell'],['Problem-solving','3 workers take 6 days. 9 equal workers take|2 days|18 days|3 days|1 day'],['Verbal reasoning','Book is to reading as fork is to|eating|writing|cooking|cutting']];
