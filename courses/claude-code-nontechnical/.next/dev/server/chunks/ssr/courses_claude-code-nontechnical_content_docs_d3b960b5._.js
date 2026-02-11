module.exports = [
"[project]/courses/claude-code-nontechnical/content/docs/module-03/index.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MDXContent,
    "frontmatter",
    ()=>frontmatter,
    "structuredData",
    ()=>structuredData,
    "toc",
    ()=>toc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/courses/claude-code-nontechnical/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-runtime.js [app-rsc] (ecmascript)");
;
let frontmatter = {
    "title": "Working with Data",
    "description": "Use Claude Code to explore, analyze, clean, and visualize your data files — no spreadsheet formulas required",
    "module": 3
};
let structuredData = {
    "contents": [
        {
            "heading": "working-with-data",
            "content": "Data analysis is where Claude Code starts paying for itself.\nIf you've ever waited days for someone to pull numbers from a spreadsheet, or spent an afternoon wrestling with pivot tables, this module is for you."
        },
        {
            "heading": "working-with-data",
            "content": "You'll learn how to point Claude Code at your data files and ask questions in plain language.\n\"What are the top 10 customers by revenue?\"\n\"How do this quarter's numbers compare to last year?\"\n\"Clean up the inconsistent names in the region column.\""
        },
        {
            "heading": "working-with-data",
            "content": "Claude Code handles the technical work behind the scenes.\nYou describe what you want, review the results, and iterate — the same conversation skills you built in Module 2, applied to your actual data."
        },
        {
            "heading": "what-youll-learn",
            "content": "How to open and explore data files (CSV, Excel, JSON) without writing formulas"
        },
        {
            "heading": "what-youll-learn",
            "content": "Asking business questions and getting answers in seconds"
        },
        {
            "heading": "what-youll-learn",
            "content": "Cleaning messy data: fixing inconsistencies, removing duplicates, filling gaps"
        },
        {
            "heading": "what-youll-learn",
            "content": "Combining data from multiple files"
        },
        {
            "heading": "what-youll-learn",
            "content": "Creating charts and visual reports"
        },
        {
            "heading": "what-youll-learn",
            "content": "Building summary reports for stakeholders"
        },
        {
            "heading": "what-youll-learn",
            "content": "Spotting when Claude Code gets the numbers wrong (and how to prevent it)"
        },
        {
            "heading": "what-youll-learn",
            "content": "A toolkit of reusable data prompts"
        },
        {
            "heading": "what-youll-need",
            "content": "Claude Code installed and working (Module 1)"
        },
        {
            "heading": "what-youll-need",
            "content": "Comfort with the conversation cycle: ask, review, iterate (Module 2)"
        },
        {
            "heading": "what-youll-need",
            "content": "A data file to work with — a CSV export from any tool you use, or a spreadsheet saved as CSV"
        },
        {
            "heading": "what-youll-need",
            "content": "No spreadsheet expertise required.\nNo formulas, no pivot tables, no VLOOKUP.\nJust plain language and your data."
        }
    ],
    "headings": [
        {
            "id": "working-with-data",
            "content": "Working with data"
        },
        {
            "id": "what-youll-learn",
            "content": "What you'll learn"
        },
        {
            "id": "what-youll-need",
            "content": "What you'll need"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#working-with-data",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Working with data"
        })
    },
    {
        depth: 3,
        url: "#what-youll-learn",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What you'll learn"
        })
    },
    {
        depth: 3,
        url: "#what-youll-need",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What you'll need"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        h2: "h2",
        h3: "h3",
        li: "li",
        p: "p",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "working-with-data",
                children: "Working with data"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Data analysis is where Claude Code starts paying for itself.\nIf you've ever waited days for someone to pull numbers from a spreadsheet, or spent an afternoon wrestling with pivot tables, this module is for you."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You'll learn how to point Claude Code at your data files and ask questions in plain language.\n\"What are the top 10 customers by revenue?\"\n\"How do this quarter's numbers compare to last year?\"\n\"Clean up the inconsistent names in the region column.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code handles the technical work behind the scenes.\nYou describe what you want, review the results, and iterate — the same conversation skills you built in Module 2, applied to your actual data."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "what-youll-learn",
                children: "What you'll learn"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "How to open and explore data files (CSV, Excel, JSON) without writing formulas"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Asking business questions and getting answers in seconds"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Cleaning messy data: fixing inconsistencies, removing duplicates, filling gaps"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Combining data from multiple files"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Creating charts and visual reports"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Building summary reports for stakeholders"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Spotting when Claude Code gets the numbers wrong (and how to prevent it)"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "A toolkit of reusable data prompts"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "what-youll-need",
                children: "What you'll need"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Claude Code installed and working (Module 1)"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Comfort with the conversation cycle: ask, review, iterate (Module 2)"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "A data file to work with — a CSV export from any tool you use, or a spreadsheet saved as CSV"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "No spreadsheet expertise required.\nNo formulas, no pivot tables, no VLOOKUP.\nJust plain language and your data."
            })
        ]
    });
}
function MDXContent(props = {}) {
    const { wrapper: MDXLayout } = props.components || {};
    return MDXLayout ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(MDXLayout, {
        ...props,
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_createMdxContent, {
            ...props
        })
    }) : _createMdxContent(props);
}
}),
"[project]/courses/claude-code-nontechnical/content/docs/module-03/01-exploring-data-files.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MDXContent,
    "frontmatter",
    ()=>frontmatter,
    "structuredData",
    ()=>structuredData,
    "toc",
    ()=>toc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/courses/claude-code-nontechnical/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-runtime.js [app-rsc] (ecmascript)");
;
let frontmatter = {
    "title": "Exploring Data Files",
    "description": "How to open CSV, Excel, and JSON files in Claude Code and get an instant summary of your data",
    "module": 3,
    "page": 1,
    "section": "3.1",
    "topic": "Opening and exploring data files with Claude Code"
};
let structuredData = {
    "contents": [
        {
            "heading": "the-data-files-on-your-computer",
            "content": "You probably already have data files on your computer.\nEvery time you export a report from your CRM (customer relationship management tool), download a spreadsheet from Google Sheets, or pull numbers out of an analytics platform, you're creating a data file."
        },
        {
            "heading": "the-data-files-on-your-computer",
            "content": "Here are the three most common types you'll work with."
        },
        {
            "heading": "the-data-files-on-your-computer",
            "content": "CSV files (.csv) are the universal format for data.\nCSV stands for \"comma-separated values.\"\nOpen one in a text editor and you'll see rows of information with commas between each piece of data.\nOpen the same file in Excel or Google Sheets and it looks like a normal spreadsheet.\nMost business tools can export to CSV."
        },
        {
            "heading": "the-data-files-on-your-computer",
            "content": "Excel files (.xlsx) are spreadsheets created in Microsoft Excel or Google Sheets.\nThey can hold multiple sheets, formatting, and formulas.\nClaude Code can read these, though CSV is often easier to work with."
        },
        {
            "heading": "the-data-files-on-your-computer",
            "content": "JSON files (.json) are a structured text format common in web tools and software.\nIf you've ever downloaded data from a web service or analytics platform, it was probably JSON.\nIt looks like nested text with curly braces and brackets.\nYou don't need to understand the format. Claude Code does."
        },
        {
            "heading": "the-data-files-on-your-computer",
            "content": "There are other data formats out there, but CSV, Excel, and JSON cover nearly everything you'll encounter in business work."
        },
        {
            "heading": "setting-up-a-data-project-folder",
            "content": "Before you start analyzing data, put your files in a dedicated folder.\nThis keeps things organized and makes sure Claude Code can find everything."
        },
        {
            "heading": "setting-up-a-data-project-folder",
            "content": "Create a folder on your computer, something like sales-analysis or q1-data-review.\nCopy the data files you want to analyze into that folder."
        },
        {
            "heading": "setting-up-a-data-project-folder",
            "content": "Then open your terminal, use cd to move into that folder, and start Claude Code:"
        },
        {
            "heading": "setting-up-a-data-project-folder",
            "content": "Now Claude Code is looking at that folder and everything in it.\nAny data file you placed there is ready to explore."
        },
        {
            "heading": "setting-up-a-data-project-folder",
            "content": "Tip: Always work on copies of your data files, not the originals.\nCopy the files into your project folder rather than moving them.\nThat way, your original data is safe no matter what."
        },
        {
            "heading": "your-first-data-question",
            "content": "Say you have a file called customer_orders.csv that you exported from your CRM.\nYou're not sure exactly what's in it. How many records? What columns? Is the data complete?"
        },
        {
            "heading": "your-first-data-question",
            "content": "Type this:"
        },
        {
            "heading": "your-first-data-question",
            "content": "Claude Code reads the file and gives you something like this:"
        },
        {
            "heading": "your-first-data-question",
            "content": "In about ten seconds, you know more about this file than you would after five minutes of scrolling in Excel."
        },
        {
            "heading": "what-happened-behind-the-scenes",
            "content": "Here's something worth understanding, even though you never need to do it yourself."
        },
        {
            "heading": "what-happened-behind-the-scenes",
            "content": "When you asked Claude Code to summarize that CSV, it didn't just \"read\" the file the way you'd read a book.\nIt wrote a short Python script behind the scenes, using a data analysis tool called pandas.\nThat script loaded the file, counted the rows, checked each column for missing values, and formatted the results.\nClaude Code ran it on your computer, read the output, and showed you the answer."
        },
        {
            "heading": "what-happened-behind-the-scenes",
            "content": "You never see the script.\nYou never need to understand it.\nBut knowing this explains why Claude Code behaves the way it does with data."
        },
        {
            "heading": "what-happened-behind-the-scenes",
            "content": "It takes a moment to respond because it's writing and running a program, not scanning text.\nA few seconds of wait time is normal."
        },
        {
            "heading": "what-happened-behind-the-scenes",
            "content": "The first time you analyze data, Claude Code may need to install pandas or another data tool.\nIt will ask your permission first.\nSay yes. These are standard, widely-used tools."
        },
        {
            "heading": "what-happened-behind-the-scenes",
            "content": "And because the script runs on your machine, there's no file size limit.\nA file with 100,000 rows works the same as one with 100 rows, as long as your computer has enough memory."
        },
        {
            "heading": "how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
            "content": "If you've used ChatGPT or Claude.ai (the web version), you've probably uploaded files to ask questions about them.\nClaude Code works differently, and the differences matter when you're doing data work."
        },
        {
            "heading": "how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
            "content": "With web tools, you drag a file into a browser window, wait for it to upload, and then ask questions.\nChatGPT limits uploaded files to 512 MB.\nClaude.ai's web version caps at 30 MB per file.\nStart a new chat and you have to upload the file all over again."
        },
        {
            "heading": "how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
            "content": "Claude Code skips all of that.\nYour files are already on your computer, sitting in your project folder.\nClaude Code reads them directly. No uploading, no size limits, no re-uploading when you start a new conversation.\nIf your computer can open the file, Claude Code can work with it."
        },
        {
            "heading": "how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
            "content": "You can also work with multiple files at once.\nWeb tools limit how many files you can reference in a single conversation.\nClaude Code can see every file in your project folder, whether that's ten files or fifty."
        },
        {
            "heading": "how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
            "content": "One more difference worth knowing: your raw data files never leave your machine.\nThe data processing happens locally.\nHowever, the results of that processing (summaries, numbers, data snippets) do get sent to Anthropic's servers as part of the conversation, so Claude Code can format its answer."
        },
        {
            "heading": "how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
            "content": "Heads up: Your raw data files stay on your computer, but anything Claude Code writes in its response travels to Anthropic's servers.\nIf your data contains sensitive information (personal health records, financial account numbers), check your company's policy before using any AI tool with it."
        },
        {
            "heading": "exploring-different-file-types",
            "content": "The approach works the same regardless of the file type."
        },
        {
            "heading": "exploring-different-file-types",
            "content": "If you have an Excel file with multiple sheets, ask Claude Code what's in it:"
        },
        {
            "heading": "exploring-different-file-types",
            "content": "Claude Code lists all the sheets and summarizes each one."
        },
        {
            "heading": "exploring-different-file-types",
            "content": "JSON files work the same way, even though they're harder to read on your own:"
        },
        {
            "heading": "exploring-different-file-types",
            "content": "Claude Code flattens the nested structure and tells you what you're working with."
        },
        {
            "heading": "exploring-different-file-types",
            "content": "You can even hand it a file when you're not sure what format the data is in:"
        },
        {
            "heading": "exploring-different-file-types",
            "content": "Claude Code figures out the format and summarizes the contents, even if the file extension doesn't match the actual data inside."
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "Here are prompts you can reuse any time you get a new data file:"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "What you want to know"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "What to type"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "Basic overview"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "\"Summarize this file. How many rows, what columns, any missing data?\""
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "First few records"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "\"Show me the first 10 rows of this file\""
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "Column types"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "\"What kind of data is in each column? Numbers, text, dates?\""
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "Unique values"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "\"What are the unique values in the status column?\""
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "Date range"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "\"What's the earliest and latest date in the order_date column?\""
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "Data quality"
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "\"Are there any obvious data quality problems in this file?\""
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "These prompts work with CSV, Excel, and JSON files.\nStart with one of these, then follow up with more specific questions based on what you find."
        },
        {
            "heading": "quick-exploration-prompts",
            "content": "Next, you'll move from \"what's in this file\" to \"what does this data tell me,\" asking real business questions about your data."
        }
    ],
    "headings": [
        {
            "id": "the-data-files-on-your-computer",
            "content": "The data files on your computer"
        },
        {
            "id": "setting-up-a-data-project-folder",
            "content": "Setting up a data project folder"
        },
        {
            "id": "your-first-data-question",
            "content": "Your first data question"
        },
        {
            "id": "what-happened-behind-the-scenes",
            "content": "What happened behind the scenes"
        },
        {
            "id": "how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
            "content": "How this compares to uploading files to ChatGPT or Claude.ai"
        },
        {
            "id": "exploring-different-file-types",
            "content": "Exploring different file types"
        },
        {
            "id": "quick-exploration-prompts",
            "content": "Quick exploration prompts"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#the-data-files-on-your-computer",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The data files on your computer"
        })
    },
    {
        depth: 2,
        url: "#setting-up-a-data-project-folder",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Setting up a data project folder"
        })
    },
    {
        depth: 2,
        url: "#your-first-data-question",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Your first data question"
        })
    },
    {
        depth: 2,
        url: "#what-happened-behind-the-scenes",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What happened behind the scenes"
        })
    },
    {
        depth: 2,
        url: "#how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "How this compares to uploading files to ChatGPT or Claude.ai"
        })
    },
    {
        depth: 2,
        url: "#exploring-different-file-types",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Exploring different file types"
        })
    },
    {
        depth: 2,
        url: "#quick-exploration-prompts",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Quick exploration prompts"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        blockquote: "blockquote",
        code: "code",
        h2: "h2",
        p: "p",
        pre: "pre",
        span: "span",
        strong: "strong",
        table: "table",
        tbody: "tbody",
        td: "td",
        th: "th",
        thead: "thead",
        tr: "tr",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-data-files-on-your-computer",
                children: "The data files on your computer"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You probably already have data files on your computer.\nEvery time you export a report from your CRM (customer relationship management tool), download a spreadsheet from Google Sheets, or pull numbers out of an analytics platform, you're creating a data file."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here are the three most common types you'll work with."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "CSV files"
                    }),
                    " (.csv) are the universal format for data.\nCSV stands for \"comma-separated values.\"\nOpen one in a text editor and you'll see rows of information with commas between each piece of data.\nOpen the same file in Excel or Google Sheets and it looks like a normal spreadsheet.\nMost business tools can export to CSV."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Excel files"
                    }),
                    " (.xlsx) are spreadsheets created in Microsoft Excel or Google Sheets.\nThey can hold multiple sheets, formatting, and formulas.\nClaude Code can read these, though CSV is often easier to work with."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "JSON files"
                    }),
                    " (.json) are a structured text format common in web tools and software.\nIf you've ever downloaded data from a web service or analytics platform, it was probably JSON.\nIt looks like nested text with curly braces and brackets.\nYou don't need to understand the format. Claude Code does."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "There are other data formats out there, but CSV, Excel, and JSON cover nearly everything you'll encounter in business work."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "setting-up-a-data-project-folder",
                children: "Setting up a data project folder"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Before you start analyzing data, put your files in a dedicated folder.\nThis keeps things organized and makes sure Claude Code can find everything."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Create a folder on your computer, something like ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "sales-analysis"
                    }),
                    " or ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "q1-data-review"
                    }),
                    ".\nCopy the data files you want to analyze into that folder."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Then open your terminal, use ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "cd"
                    }),
                    " to move into that folder, and start Claude Code:"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.pre, {
                    className: "shiki shiki-themes github-light github-dark",
                    style: {
                        "--shiki-light": "#24292e",
                        "--shiki-dark": "#e1e4e8",
                        "--shiki-light-bg": "#fff",
                        "--shiki-dark-bg": "#24292e"
                    },
                    tabIndex: "0",
                    icon: "<svg viewBox=\"0 0 24 24\"><path d=\"M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z\" fill=\"currentColor\" /></svg>",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.code, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "cd ~/Documents/sales-analysis"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "claude"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Now Claude Code is looking at that folder and everything in it.\nAny data file you placed there is ready to explore."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.blockquote, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Tip:"
                            }),
                            " Always work on copies of your data files, not the originals.\nCopy the files into your project folder rather than moving them.\nThat way, your original data is safe no matter what."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "your-first-data-question",
                children: "Your first data question"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Say you have a file called ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "customer_orders.csv"
                    }),
                    " that you exported from your CRM.\nYou're not sure exactly what's in it. How many records? What columns? Is the data complete?"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Type this:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.pre, {
                    className: "shiki shiki-themes github-light github-dark",
                    style: {
                        "--shiki-light": "#24292e",
                        "--shiki-dark": "#e1e4e8",
                        "--shiki-light-bg": "#fff",
                        "--shiki-dark-bg": "#24292e"
                    },
                    tabIndex: "0",
                    icon: "<svg viewBox=\"0 0 24 24\"><path d=\"M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z\" fill=\"currentColor\" /></svg>",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                            className: "line",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                children: "Summarize the file customer_orders.csv. How many rows does it have, what columns are in it, and is any data missing?"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code reads the file and gives you something like this:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.pre, {
                    className: "shiki shiki-themes github-light github-dark",
                    style: {
                        "--shiki-light": "#24292e",
                        "--shiki-dark": "#e1e4e8",
                        "--shiki-light-bg": "#fff",
                        "--shiki-dark-bg": "#24292e"
                    },
                    tabIndex: "0",
                    icon: "<svg viewBox=\"0 0 24 24\"><path d=\"M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z\" fill=\"currentColor\" /></svg>",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.code, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "The file customer_orders.csv contains 2,847 rows and 12 columns:"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {})
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- order_id: unique identifier for each order (no missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- customer_name: name of the customer (3 missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- email: customer email address (15 missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- order_date: date the order was placed (no missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- product: product name (no missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- quantity: number of items ordered (no missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- unit_price: price per item (no missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- total: order total (no missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- region: sales region (8 missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- status: order status - Shipped, Pending, Cancelled (no missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- payment_method: Credit Card, PayPal, Bank Transfer (2 missing values)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- notes: free-text notes (1,204 missing values - this field is often left blank)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {})
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Overall: 2,847 orders across 12 columns. Most data is complete."
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "The notes column is only about 58% filled, which is normal for an"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "optional field. The 8 missing region values and 15 missing emails"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "might be worth cleaning up."
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "In about ten seconds, you know more about this file than you would after five minutes of scrolling in Excel."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-happened-behind-the-scenes",
                children: "What happened behind the scenes"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's something worth understanding, even though you never need to do it yourself."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "When you asked Claude Code to summarize that CSV, it didn't just \"read\" the file the way you'd read a book.\nIt wrote a short Python script behind the scenes, using a data analysis tool called pandas.\nThat script loaded the file, counted the rows, checked each column for missing values, and formatted the results.\nClaude Code ran it on your computer, read the output, and showed you the answer."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You never see the script.\nYou never need to understand it.\nBut knowing this explains why Claude Code behaves the way it does with data."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "It takes a moment to respond because it's writing and running a program, not scanning text.\nA few seconds of wait time is normal."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The first time you analyze data, Claude Code may need to install pandas or another data tool.\nIt will ask your permission first.\nSay yes. These are standard, widely-used tools."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "And because the script runs on your machine, there's no file size limit.\nA file with 100,000 rows works the same as one with 100 rows, as long as your computer has enough memory."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "how-this-compares-to-uploading-files-to-chatgpt-or-claudeai",
                children: "How this compares to uploading files to ChatGPT or Claude.ai"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you've used ChatGPT or Claude.ai (the web version), you've probably uploaded files to ask questions about them.\nClaude Code works differently, and the differences matter when you're doing data work."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "With web tools, you drag a file into a browser window, wait for it to upload, and then ask questions.\nChatGPT limits uploaded files to 512 MB.\nClaude.ai's web version caps at 30 MB per file.\nStart a new chat and you have to upload the file all over again."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code skips all of that.\nYour files are already on your computer, sitting in your project folder.\nClaude Code reads them directly. No uploading, no size limits, no re-uploading when you start a new conversation.\nIf your computer can open the file, Claude Code can work with it."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can also work with multiple files at once.\nWeb tools limit how many files you can reference in a single conversation.\nClaude Code can see every file in your project folder, whether that's ten files or fifty."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "One more difference worth knowing: your raw data files never leave your machine.\nThe data processing happens locally.\nHowever, the results of that processing (summaries, numbers, data snippets) do get sent to Anthropic's servers as part of the conversation, so Claude Code can format its answer."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.blockquote, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Heads up:"
                            }),
                            " Your raw data files stay on your computer, but anything Claude Code writes in its response travels to Anthropic's servers.\nIf your data contains sensitive information (personal health records, financial account numbers), check your company's policy before using any AI tool with it."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "exploring-different-file-types",
                children: "Exploring different file types"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The approach works the same regardless of the file type."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you have an Excel file with multiple sheets, ask Claude Code what's in it:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.pre, {
                    className: "shiki shiki-themes github-light github-dark",
                    style: {
                        "--shiki-light": "#24292e",
                        "--shiki-dark": "#e1e4e8",
                        "--shiki-light-bg": "#fff",
                        "--shiki-dark-bg": "#24292e"
                    },
                    tabIndex: "0",
                    icon: "<svg viewBox=\"0 0 24 24\"><path d=\"M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z\" fill=\"currentColor\" /></svg>",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.code, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Open the file quarterly_report.xlsx. What sheets does it have, and how"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "many rows are in each one?"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code lists all the sheets and summarizes each one."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "JSON files work the same way, even though they're harder to read on your own:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.pre, {
                    className: "shiki shiki-themes github-light github-dark",
                    style: {
                        "--shiki-light": "#24292e",
                        "--shiki-dark": "#e1e4e8",
                        "--shiki-light-bg": "#fff",
                        "--shiki-dark-bg": "#24292e"
                    },
                    tabIndex: "0",
                    icon: "<svg viewBox=\"0 0 24 24\"><path d=\"M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z\" fill=\"currentColor\" /></svg>",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.code, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Read the file analytics_export.json and tell me what's in it. How many"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "records are there and what fields does each record have?"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code flattens the nested structure and tells you what you're working with."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can even hand it a file when you're not sure what format the data is in:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.pre, {
                    className: "shiki shiki-themes github-light github-dark",
                    style: {
                        "--shiki-light": "#24292e",
                        "--shiki-dark": "#e1e4e8",
                        "--shiki-light-bg": "#fff",
                        "--shiki-dark-bg": "#24292e"
                    },
                    tabIndex: "0",
                    icon: "<svg viewBox=\"0 0 24 24\"><path d=\"M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z\" fill=\"currentColor\" /></svg>",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.code, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "What kind of file is data_dump.txt? Can you read it and tell me what"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "format the data is in?"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code figures out the format and summarizes the contents, even if the file extension doesn't match the actual data inside."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "quick-exploration-prompts",
                children: "Quick exploration prompts"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here are prompts you can reuse any time you get a new data file:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "What you want to know"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "What to type"
                                })
                            ]
                        })
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Basic overview"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Summarize this file. How many rows, what columns, any missing data?\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "First few records"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Show me the first 10 rows of this file\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Column types"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"What kind of data is in each column? Numbers, text, dates?\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Unique values"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"What are the unique values in the status column?\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Date range"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"What's the earliest and latest date in the order_date column?\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Data quality"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Are there any obvious data quality problems in this file?\""
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "These prompts work with CSV, Excel, and JSON files.\nStart with one of these, then follow up with more specific questions based on what you find."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Next, you'll move from \"what's in this file\" to \"what does this data tell me,\" asking real business questions about your data."
            })
        ]
    });
}
function MDXContent(props = {}) {
    const { wrapper: MDXLayout } = props.components || {};
    return MDXLayout ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(MDXLayout, {
        ...props,
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_createMdxContent, {
            ...props
        })
    }) : _createMdxContent(props);
}
}),
"[project]/courses/claude-code-nontechnical/content/docs/module-03/meta.json.json?collection=docs (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"title":"Working with Data","pages":["index","01-exploring-data-files","02-asking-questions","03-cleaning-messy-data","04-transforming-combining","05-charts-visualizations","06-building-reports","07-when-analysis-goes-wrong","08-data-toolkit","09-exercise"]});}),
"[project]/courses/claude-code-nontechnical/content/docs/index.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MDXContent,
    "frontmatter",
    ()=>frontmatter,
    "structuredData",
    ()=>structuredData,
    "toc",
    ()=>toc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/courses/claude-code-nontechnical/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-runtime.js [app-rsc] (ecmascript)");
;
let frontmatter = {
    "title": "Claude Code for Non-Developers",
    "description": "A practical guide to using Claude Code for real work — no programming experience required."
};
let structuredData = {
    "contents": [
        {
            "heading": "welcome",
            "content": "This course teaches you how to use Claude Code as a powerful tool for your work — whether you're a product manager, designer, analyst, marketer, or anyone else who works with computers daily but doesn't write code."
        },
        {
            "heading": "welcome",
            "content": "You'll learn how to install Claude Code, talk to it in plain language, and use it to automate tasks, analyze data, and build simple tools — all without becoming a programmer."
        },
        {
            "heading": "what-youll-learn",
            "content": "How to install and launch Claude Code on your machine"
        },
        {
            "heading": "what-youll-learn",
            "content": "How to navigate the terminal with confidence"
        },
        {
            "heading": "what-youll-learn",
            "content": "How to use Claude Code to analyze data files"
        },
        {
            "heading": "what-youll-learn",
            "content": "How to automate repetitive file and text tasks"
        },
        {
            "heading": "what-youll-learn",
            "content": "How to build simple scripts and tools for your own use"
        },
        {
            "heading": "what-youll-learn",
            "content": "When Claude Code is the right tool vs. when to ask a developer"
        },
        {
            "heading": "how-to-use-this-course",
            "content": "Work through the modules in order.\nEach module builds on the previous one, starting from zero and gradually expanding what you can do.\nEvery module includes a worked example you can follow along with and an exercise to practice on your own."
        }
    ],
    "headings": [
        {
            "id": "welcome",
            "content": "Welcome"
        },
        {
            "id": "what-youll-learn",
            "content": "What you'll learn"
        },
        {
            "id": "how-to-use-this-course",
            "content": "How to use this course"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#welcome",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Welcome"
        })
    },
    {
        depth: 2,
        url: "#what-youll-learn",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What you'll learn"
        })
    },
    {
        depth: 2,
        url: "#how-to-use-this-course",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "How to use this course"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        h2: "h2",
        li: "li",
        p: "p",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "welcome",
                children: "Welcome"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This course teaches you how to use Claude Code as a powerful tool for your work — whether you're a product manager, designer, analyst, marketer, or anyone else who works with computers daily but doesn't write code."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You'll learn how to install Claude Code, talk to it in plain language, and use it to automate tasks, analyze data, and build simple tools — all without becoming a programmer."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-youll-learn",
                children: "What you'll learn"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "How to install and launch Claude Code on your machine"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "How to navigate the terminal with confidence"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "How to use Claude Code to analyze data files"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "How to automate repetitive file and text tasks"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "How to build simple scripts and tools for your own use"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "When Claude Code is the right tool vs. when to ask a developer"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "how-to-use-this-course",
                children: "How to use this course"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Work through the modules in order.\nEach module builds on the previous one, starting from zero and gradually expanding what you can do.\nEvery module includes a worked example you can follow along with and an exercise to practice on your own."
            })
        ]
    });
}
function MDXContent(props = {}) {
    const { wrapper: MDXLayout } = props.components || {};
    return MDXLayout ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(MDXLayout, {
        ...props,
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_createMdxContent, {
            ...props
        })
    }) : _createMdxContent(props);
}
}),
"[project]/courses/claude-code-nontechnical/content/docs/meta.json.json?collection=docs (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"title":"Course","pages":["index","---Modules---","module-01","module-02","module-03","module-04","module-05","module-06","module-07","module-08"]});}),
];

//# sourceMappingURL=courses_claude-code-nontechnical_content_docs_d3b960b5._.js.map