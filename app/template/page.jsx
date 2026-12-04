import Tabs from "@/components/test/Tabs/Tabs";

// make a variables for the list of the tab
const myTabs = [
  { label: "Overview", 
    content: <p>Overview</p> },
  { label: "Competitors", 
    content: <p>Competitors</p> },
  { label: "Audience", 
    content: <p>Audience</p> },
  { label: "Content Creation", 
    content: <p>Content Creation</p> },
  { label: "Content Calendar", 
    content: <p>Content Calendar</p> },
  { label: "Reports", 
    content: <p>Reports</p> },
];
// label: name of the content
// content: to show the result as a paragraph HTML tag


// export a function that what will show on the page
export default function TemplatePage() {
  return (
        <Tabs
          tabs={myTabs}
          logo="/logo.png"
          heading="Sixth Sense"
          title="WORKSPACE"
        />
  );
}
