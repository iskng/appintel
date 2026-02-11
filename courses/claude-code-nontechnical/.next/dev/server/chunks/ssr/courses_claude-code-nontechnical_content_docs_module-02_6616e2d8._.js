module.exports = [
"[project]/courses/claude-code-nontechnical/content/docs/module-02/meta.json.json?collection=docs (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"title":"Thinking in Conversations","pages":["index","01-what-claude-code-can-see-and-do","02-giving-good-instructions","03-reviewing-what-claude-code-did","04-asking-for-changes","05-when-conversations-go-wrong","06-managing-conversations","07-keeping-context-with-claude-md","08-putting-it-all-together","09-exercise"]});}),
"[project]/courses/claude-code-nontechnical/content/docs/module-02/index.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "Thinking in Conversations",
    "description": "How to communicate with Claude Code effectively — what it can see, how to give good instructions, and how to iterate on results.",
    "module": 2,
    "page": 0,
    "section": "2.0",
    "topic": "Module 2 overview — building the mental model for working with Claude Code"
};
let structuredData = {
    "contents": [
        {
            "heading": "what-this-module-covers",
            "content": "In Module 1, you installed Claude Code and had your first conversation.\nYou saw that it works — you typed something in plain language, and it did something useful."
        },
        {
            "heading": "what-this-module-covers",
            "content": "This module teaches you how to work with it well."
        },
        {
            "heading": "what-this-module-covers",
            "content": "You'll learn what Claude Code can and can't see on your computer, how to describe what you want in a way that gets good results, and how to refine those results when they're not quite right.\nYou'll also learn how to manage your conversations — when to start fresh, when to keep going, and how to give Claude Code lasting context about your projects."
        },
        {
            "heading": "why-this-matters",
            "content": "The difference between getting decent results and getting great results from Claude Code comes down to how you communicate with it.\nIt's not about memorizing commands or learning technical tricks.\nIt's about building a mental model for how the tool thinks, so you can meet it halfway."
        },
        {
            "heading": "what-youll-be-able-to-do",
            "content": "By the end of this module, you'll know how to give Claude Code clear instructions, catch and fix problems in its output, and set up your projects so it remembers what matters."
        }
    ],
    "headings": [
        {
            "id": "what-this-module-covers",
            "content": "What this module covers"
        },
        {
            "id": "why-this-matters",
            "content": "Why this matters"
        },
        {
            "id": "what-youll-be-able-to-do",
            "content": "What you'll be able to do"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#what-this-module-covers",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What this module covers"
        })
    },
    {
        depth: 2,
        url: "#why-this-matters",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Why this matters"
        })
    },
    {
        depth: 2,
        url: "#what-youll-be-able-to-do",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What you'll be able to do"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        h2: "h2",
        p: "p",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-this-module-covers",
                children: "What this module covers"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "In Module 1, you installed Claude Code and had your first conversation.\nYou saw that it works — you typed something in plain language, and it did something useful."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This module teaches you how to work with it well."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You'll learn what Claude Code can and can't see on your computer, how to describe what you want in a way that gets good results, and how to refine those results when they're not quite right.\nYou'll also learn how to manage your conversations — when to start fresh, when to keep going, and how to give Claude Code lasting context about your projects."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "why-this-matters",
                children: "Why this matters"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The difference between getting decent results and getting great results from Claude Code comes down to how you communicate with it.\nIt's not about memorizing commands or learning technical tricks.\nIt's about building a mental model for how the tool thinks, so you can meet it halfway."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-youll-be-able-to-do",
                children: "What you'll be able to do"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "By the end of this module, you'll know how to give Claude Code clear instructions, catch and fix problems in its output, and set up your projects so it remembers what matters."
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/09-exercise.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "Exercise: Rewrite jargon-heavy text",
    "description": "Practice the ask, review, refine loop by using Claude Code to rewrite dense business text through three rounds of feedback",
    "module": 2,
    "page": 9,
    "section": "2.9",
    "topic": "Guided exercise iterating through multiple rounds of text revision with Claude Code"
};
let structuredData = {
    "contents": [
        {
            "heading": "what-youll-practice",
            "content": "This exercise puts the conversation skills from Module 2 to work: giving clear instructions, reviewing what Claude Code produces, iterating with specific feedback, and knowing when to stop."
        },
        {
            "heading": "what-youll-practice",
            "content": "You'll take a block of jargon-heavy text and work with Claude Code to rewrite it in plain language.\nBut you won't accept the first draft.\nYou'll go through three rounds of feedback, and each round you'll get more specific about what you want changed."
        },
        {
            "heading": "what-youll-practice",
            "content": "By the end, you'll have practiced the feedback loop that makes Claude Code worth using."
        },
        {
            "heading": "before-you-start",
            "content": "You need:"
        },
        {
            "heading": "before-you-start",
            "content": "Claude Code installed and working."
        },
        {
            "heading": "before-you-start",
            "content": "A block of jargon-heavy text. You have two options:"
        },
        {
            "heading": "before-you-start",
            "content": "Option A: Use text from your own work.\nFind a real email, report paragraph, or internal memo that's packed with buzzwords and hard to read.\nCopy it into a plain text file (a .txt file you can create in any text editor).\nReal text makes the exercise better because you'll actually care about the result."
        },
        {
            "heading": "before-you-start",
            "content": "Option B: Use this sample.\nIf you don't have something handy, create a file with the text below.\nIt's the kind of corporate writing that makes people's eyes glaze over."
        },
        {
            "heading": "before-you-start",
            "content": "Open your terminal, navigate to a folder you'd like to work in, and start Claude Code:"
        },
        {
            "heading": "before-you-start",
            "content": "Then ask Claude Code to create the sample file:"
        },
        {
            "heading": "before-you-start",
            "content": "Either way, you should have a text file with dense, jargon-filled writing ready to go."
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "Ask Claude Code to rewrite the text in plain language:"
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "When Claude Code finishes, read the revised version.\nDon't glance at it and move on — actually compare it to the original."
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "Ask yourself:"
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "Did it remove the jargon?"
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "Does the meaning stay the same?"
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "Is it clear who needs to do what?"
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "Does the tone feel right for a team email?"
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "You'll probably notice that the first pass is better than the original, but not quite what you'd send.\nMaybe it's too casual.\nMaybe it stripped out detail you actually needed.\nThe structure might have changed in a way that doesn't work.\nOr maybe it read your mind and nailed it on the first try — but that's rare."
        },
        {
            "heading": "step-1-the-first-rewrite",
            "content": "That's expected.\nThe first draft is a starting point, not the finish line."
        },
        {
            "heading": "step-2-feedback-on-tone",
            "content": "Now give Claude Code feedback about the tone.\nBe specific about what needs to change. Don't say \"make it better.\""
        },
        {
            "heading": "step-2-feedback-on-tone",
            "content": "Try something like this:"
        },
        {
            "heading": "step-2-feedback-on-tone",
            "content": "Or, if the opposite happened and it's too stiff:"
        },
        {
            "heading": "step-2-feedback-on-tone",
            "content": "After Claude Code updates the file, read it again.\nCompare it to the first version."
        },
        {
            "heading": "step-2-feedback-on-tone",
            "content": "Did the tone shift in the direction you asked?\nDid it keep the improvements from the first pass?\nDid anything get worse while the tone improved?"
        },
        {
            "heading": "step-2-feedback-on-tone",
            "content": "Tip: Be honest about what bothers you. The more precise your feedback, the better the next version. \"The opening paragraph sounds robotic\" is more useful than \"fix the tone.\""
        },
        {
            "heading": "step-3-feedback-on-content",
            "content": "The tone should be closer now.\nThis round, focus on the substance."
        },
        {
            "heading": "step-3-feedback-on-content",
            "content": "Look at the rewrite and ask: does it actually say what the original meant to say?\nSometimes jargon carries real meaning that gets lost in translation.\n\"KPIs\" might need to become \"the three metrics we track monthly.\"\n\"Sunset legacy processes\" might need to become \"stop using the old spreadsheet workflow.\""
        },
        {
            "heading": "step-3-feedback-on-content",
            "content": "Give Claude Code specific content feedback:"
        },
        {
            "heading": "step-3-feedback-on-content",
            "content": "Read the result.\nAt this point, you should have a version that's clear, professional, and says what the original intended, without the jargon."
        },
        {
            "heading": "step-3-feedback-on-content",
            "content": "If it's not there yet, keep going.\nThere's no rule that says you have to stop at three rounds.\nBut if you've been correcting the same issue repeatedly, remember the two-correction rule from this module: clear the conversation and start over with a better initial prompt."
        },
        {
            "heading": "step-4-check-your-work",
            "content": "Do a final comparison.\nAsk Claude Code:"
        },
        {
            "heading": "step-4-check-your-work",
            "content": "This is the verification step.\nClaude Code can spot differences between two pieces of text, which makes it a useful second pair of eyes."
        },
        {
            "heading": "step-4-check-your-work",
            "content": "Read through the comparison.\nIf anything was lost or distorted, fix it now."
        },
        {
            "heading": "step-4-check-your-work",
            "content": "When you're satisfied that the revised version says the same thing as the original, only clearer, you're done."
        },
        {
            "heading": "what-you-practiced",
            "content": "You went through the full conversation cycle three times:"
        },
        {
            "heading": "what-you-practiced",
            "content": "Ask: Rewrite this in plain language."
        },
        {
            "heading": "what-you-practiced",
            "content": "Review: Read the result and identify what's off."
        },
        {
            "heading": "what-you-practiced",
            "content": "Refine: Name the problem and tell Claude Code what to change."
        },
        {
            "heading": "what-you-practiced",
            "content": "Each round built on the previous one.\nYou didn't start over each time.\nYou iterated — which is faster than trying to get everything perfect in a single prompt and usually produces a better result."
        },
        {
            "heading": "what-you-practiced",
            "content": "This is the same pattern you'll use for data analysis, file processing, and building tools in the modules ahead.\nAsk, review, refine."
        },
        {
            "heading": "if-something-went-wrong",
            "content": "If Claude Code overwrote your original file, press Escape twice.\nYou'll see a menu with options to rewind the conversation, your files, or both.\nChoose to restore your files, then specify a different filename for the output: \"Save the rewrite to jargon-memo-revised.txt, don't change the original.\""
        },
        {
            "heading": "if-something-went-wrong",
            "content": "If the rewrites keep getting worse instead of better, /clear and start fresh.\nWrite one instruction that includes everything you want:"
        },
        {
            "heading": "if-something-went-wrong",
            "content": "If Claude Code can't find your file, check that you're in the right folder.\nType pwd (it shows which folder you're in) and then: \"List the files in this folder.\""
        },
        {
            "heading": "going-further-optional",
            "content": "If you finished quickly and want more practice:"
        },
        {
            "heading": "going-further-optional",
            "content": "Try the exercise again with a different piece of text, like a product spec, a customer email, or a project update. Notice how your instructions get more specific on the second try."
        },
        {
            "heading": "going-further-optional",
            "content": "Ask Claude Code to rewrite the memo for a different audience: \"Rewrite this as if you're explaining it to a new employee on their first day.\""
        },
        {
            "heading": "going-further-optional",
            "content": "Create a CLAUDE.md file in your folder with your writing preferences: \"I prefer short sentences, active voice, and no business jargon. When rewriting, always keep specific dates, names, and numbers.\" Then try the rewrite again and see if the first draft improves."
        },
        {
            "heading": "going-further-optional",
            "content": "Use the /init command to generate a starter CLAUDE.md, then edit it to add your style preferences."
        },
        {
            "heading": "whats-next",
            "content": "That wraps up Module 2.\nYou now have the conversation skills to work with Claude Code on real tasks.\nThat covers giving instructions, reviewing output, iterating with feedback, managing sessions, and setting up CLAUDE.md to carry your preferences forward."
        },
        {
            "heading": "whats-next",
            "content": "In Module 3, you'll put these skills to work on data.\nOpening CSV files, asking questions about your numbers, cleaning up messy spreadsheets, creating charts and reports.\nFor a lot of people, that's where Claude Code starts paying for itself."
        }
    ],
    "headings": [
        {
            "id": "what-youll-practice",
            "content": "What you'll practice"
        },
        {
            "id": "before-you-start",
            "content": "Before you start"
        },
        {
            "id": "step-1-the-first-rewrite",
            "content": "Step 1: The first rewrite"
        },
        {
            "id": "step-2-feedback-on-tone",
            "content": "Step 2: Feedback on tone"
        },
        {
            "id": "step-3-feedback-on-content",
            "content": "Step 3: Feedback on content"
        },
        {
            "id": "step-4-check-your-work",
            "content": "Step 4: Check your work"
        },
        {
            "id": "what-you-practiced",
            "content": "What you practiced"
        },
        {
            "id": "if-something-went-wrong",
            "content": "If something went wrong"
        },
        {
            "id": "going-further-optional",
            "content": "Going further (optional)"
        },
        {
            "id": "whats-next",
            "content": "What's next"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#what-youll-practice",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What you'll practice"
        })
    },
    {
        depth: 2,
        url: "#before-you-start",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Before you start"
        })
    },
    {
        depth: 2,
        url: "#step-1-the-first-rewrite",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Step 1: The first rewrite"
        })
    },
    {
        depth: 2,
        url: "#step-2-feedback-on-tone",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Step 2: Feedback on tone"
        })
    },
    {
        depth: 2,
        url: "#step-3-feedback-on-content",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Step 3: Feedback on content"
        })
    },
    {
        depth: 2,
        url: "#step-4-check-your-work",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Step 4: Check your work"
        })
    },
    {
        depth: 2,
        url: "#what-you-practiced",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What you practiced"
        })
    },
    {
        depth: 2,
        url: "#if-something-went-wrong",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "If something went wrong"
        })
    },
    {
        depth: 2,
        url: "#going-further-optional",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Going further (optional)"
        })
    },
    {
        depth: 2,
        url: "#whats-next",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What's next"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        blockquote: "blockquote",
        code: "code",
        h2: "h2",
        li: "li",
        ol: "ol",
        p: "p",
        pre: "pre",
        span: "span",
        strong: "strong",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-youll-practice",
                children: "What you'll practice"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This exercise puts the conversation skills from Module 2 to work: giving clear instructions, reviewing what Claude Code produces, iterating with specific feedback, and knowing when to stop."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You'll take a block of jargon-heavy text and work with Claude Code to rewrite it in plain language.\nBut you won't accept the first draft.\nYou'll go through three rounds of feedback, and each round you'll get more specific about what you want changed."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "By the end, you'll have practiced the feedback loop that makes Claude Code worth using."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "before-you-start",
                children: "Before you start"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You need:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ol, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Claude Code installed and working."
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "A block of jargon-heavy text. You have two options:"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Option A: Use text from your own work."
                    }),
                    "\nFind a real email, report paragraph, or internal memo that's packed with buzzwords and hard to read.\nCopy it into a plain text file (a .txt file you can create in any text editor).\nReal text makes the exercise better because you'll actually care about the result."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Option B: Use this sample."
                    }),
                    "\nIf you don't have something handy, create a file with the text below.\nIt's the kind of corporate writing that makes people's eyes glaze over."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Open your terminal, navigate to a folder you'd like to work in, and start Claude Code:"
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
                                children: "claude"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Then ask Claude Code to create the sample file:"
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
                                    children: "Create a file called jargon-memo.txt with this content:"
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
                                    children: "Team,"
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
                                    children: "Per our earlier alignment session, I wanted to circle back on the action items from last quarter's cross-functional synergy initiative. As we move forward into Q2, we need to double down on leveraging our core competencies to drive value-add deliverables across all verticals. The key takeaway from last week's deep dive is that we need to be more intentional about our go-to-market strategy, particularly around ideating scalable solutions that move the needle on KPIs."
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
                                    children: "Going forward, I'd like each team lead to socialize these findings with their direct reports and identify low-hanging fruit for quick wins. We should also sunset any legacy processes that are no longer fit for purpose. Let's table the discussion about resource allocation until we've had a chance to take this offline and do a deeper dive into the data."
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
                                    children: "Please advise on bandwidth by EOD Friday so we can right-size the project scope and ensure we're all rowing in the same direction."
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
                                    children: "Best,"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Jordan"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Either way, you should have a text file with dense, jargon-filled writing ready to go."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "step-1-the-first-rewrite",
                children: "Step 1: The first rewrite"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Ask Claude Code to rewrite the text in plain language:"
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
                                children: "Read jargon-memo.txt and rewrite it so anyone could understand it. Remove the business jargon and replace it with clear, direct language. Save the result to a new file called jargon-memo-revised.txt."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "When Claude Code finishes, read the revised version.\nDon't glance at it and move on — actually compare it to the original."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Ask yourself:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Did it remove the jargon?"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Does the meaning stay the same?"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Is it clear who needs to do what?"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Does the tone feel right for a team email?"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You'll probably notice that the first pass is better than the original, but not quite what you'd send.\nMaybe it's too casual.\nMaybe it stripped out detail you actually needed.\nThe structure might have changed in a way that doesn't work.\nOr maybe it read your mind and nailed it on the first try — but that's rare."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That's expected.\nThe first draft is a starting point, not the finish line."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "step-2-feedback-on-tone",
                children: "Step 2: Feedback on tone"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Now give Claude Code feedback about the tone.\nBe specific about what needs to change. Don't say \"make it better.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Try something like this:"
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
                                children: "The rewrite in jargon-memo-revised.txt is too casual. This is going to a team of 15 people, some of whom I don't work with daily. Make the tone professional but still clear — no jargon, but not too informal either. Keep the same structure. Update the file."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Or, if the opposite happened and it's too stiff:"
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
                                children: "The rewrite reads like a legal document. Loosen it up — this is an internal team email, not a press release. Keep it professional but make it sound like a real person writing to colleagues. Update jargon-memo-revised.txt."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "After Claude Code updates the file, read it again.\nCompare it to the first version."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Did the tone shift in the direction you asked?\nDid it keep the improvements from the first pass?\nDid anything get worse while the tone improved?"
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
                            " Be honest about what bothers you. The more precise your feedback, the better the next version. \"The opening paragraph sounds robotic\" is more useful than \"fix the tone.\""
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "step-3-feedback-on-content",
                children: "Step 3: Feedback on content"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The tone should be closer now.\nThis round, focus on the substance."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Look at the rewrite and ask: does it actually say what the original meant to say?\nSometimes jargon carries real meaning that gets lost in translation.\n\"KPIs\" might need to become \"the three metrics we track monthly.\"\n\"Sunset legacy processes\" might need to become \"stop using the old spreadsheet workflow.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Give Claude Code specific content feedback:"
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
                                    children: "Two things to fix in jargon-memo-revised.txt:"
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
                                    children: "1. Where the original says \"move the needle on KPIs,\" the rewrite should mention specific metrics if possible, or at least say \"improve our key numbers.\" Don't just delete the concept."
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
                                    children: "2. The paragraph about sunsetting legacy processes lost the original meaning. The point was: stop doing things the old way. Rewrite that paragraph to say that directly."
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
                                    children: "Keep everything else as is. Update the file."
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Read the result.\nAt this point, you should have a version that's clear, professional, and says what the original intended, without the jargon."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If it's not there yet, keep going.\nThere's no rule that says you have to stop at three rounds.\nBut if you've been correcting the same issue repeatedly, remember the two-correction rule from this module: clear the conversation and start over with a better initial prompt."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "step-4-check-your-work",
                children: "Step 4: Check your work"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Do a final comparison.\nAsk Claude Code:"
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
                                children: "Show me the original jargon-memo.txt and the revised jargon-memo-revised.txt side by side. For each paragraph, tell me: did any meaning get lost in the rewrite?"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is the verification step.\nClaude Code can spot differences between two pieces of text, which makes it a useful second pair of eyes."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Read through the comparison.\nIf anything was lost or distorted, fix it now."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "When you're satisfied that the revised version says the same thing as the original, only clearer, you're done."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-you-practiced",
                children: "What you practiced"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You went through the full conversation cycle three times:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ol, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Ask:"
                            }),
                            " Rewrite this in plain language."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Review:"
                            }),
                            " Read the result and identify what's off."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Refine:"
                            }),
                            " Name the problem and tell Claude Code what to change."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Each round built on the previous one.\nYou didn't start over each time.\nYou iterated — which is faster than trying to get everything perfect in a single prompt and usually produces a better result."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is the same pattern you'll use for data analysis, file processing, and building tools in the modules ahead.\nAsk, review, refine."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "if-something-went-wrong",
                children: "If something went wrong"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "If Claude Code overwrote your original file, press ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Escape"
                    }),
                    " twice.\nYou'll see a menu with options to rewind the conversation, your files, or both.\nChoose to restore your files, then specify a different filename for the output: \"Save the rewrite to jargon-memo-revised.txt, don't change the original.\""
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "If the rewrites keep getting worse instead of better, ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    " and start fresh.\nWrite one instruction that includes everything you want:"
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
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                            className: "line",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                children: "Rewrite jargon-memo.txt in a professional but clear tone, no business buzzwords, keep all the specific deadlines and action items. Save to jargon-memo-revised.txt."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "If Claude Code can't find your file, check that you're in the right folder.\nType ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "pwd"
                    }),
                    " (it shows which folder you're in) and then: \"List the files in this folder.\""
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "going-further-optional",
                children: "Going further (optional)"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you finished quickly and want more practice:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Try the exercise again with a different piece of text, like a product spec, a customer email, or a project update. Notice how your instructions get more specific on the second try."
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Ask Claude Code to rewrite the memo for a different audience: \"Rewrite this as if you're explaining it to a new employee on their first day.\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Create a CLAUDE.md file in your folder with your writing preferences: \"I prefer short sentences, active voice, and no business jargon. When rewriting, always keep specific dates, names, and numbers.\" Then try the rewrite again and see if the first draft improves."
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            "Use the ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/init"
                            }),
                            " command to generate a starter CLAUDE.md, then edit it to add your style preferences."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "whats-next",
                children: "What's next"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That wraps up Module 2.\nYou now have the conversation skills to work with Claude Code on real tasks.\nThat covers giving instructions, reviewing output, iterating with feedback, managing sessions, and setting up CLAUDE.md to carry your preferences forward."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "In Module 3, you'll put these skills to work on data.\nOpening CSV files, asking questions about your numbers, cleaning up messy spreadsheets, creating charts and reports.\nFor a lot of people, that's where Claude Code starts paying for itself."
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/08-putting-it-all-together.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "Putting It All Together",
    "description": "A summary of the conversation skills from this module, with a decision guide for when to iterate, start fresh, rewind, or compact.",
    "module": 2,
    "page": 8,
    "section": "2.8",
    "topic": "Summary of conversation skills with decision framework and quick reference"
};
let structuredData = {
    "contents": [
        {
            "heading": "what-youve-learned",
            "content": "This module moved fast.\nYou went from understanding what Claude Code can see in your folders, to giving it clear instructions, to reviewing its work, to iterating when the result isn't quite right, to managing conversations as they grow, to setting up a CLAUDE.md so it remembers your preferences between sessions."
        },
        {
            "heading": "what-youve-learned",
            "content": "That's everything you need to hold a productive conversation with Claude Code.\nBefore we move on, let's pull it into something you can glance at when you're in the middle of actual work and need a quick answer."
        },
        {
            "heading": "the-conversation-cycle",
            "content": "Every interaction with Claude Code follows the same loop:"
        },
        {
            "heading": "the-conversation-cycle",
            "content": "Give an instruction. Describe what you want in plain language. Focus on the outcome, not the steps."
        },
        {
            "heading": "the-conversation-cycle",
            "content": "Review the result. Check what Claude Code did. Open the file, spot-check the numbers, compare to what you expected."
        },
        {
            "heading": "the-conversation-cycle",
            "content": "Iterate if needed. Tell Claude Code what to change. Be specific about what's wrong, not that something is wrong in general."
        },
        {
            "heading": "the-conversation-cycle",
            "content": "Move on or start fresh. When the result is good enough, move to your next task. If things went sideways, clear the conversation and try again with a better prompt."
        },
        {
            "heading": "the-conversation-cycle",
            "content": "This cycle works whether you're cleaning up a spreadsheet, generating a report, or organizing files.\nIt becomes second nature faster than you'd expect."
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "Knowing when to keep going in a conversation and when to start over is one of the most useful things you can take from this module."
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "Keep iterating when:"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "The result is close to what you wanted"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "You're making small adjustments (formatting, phrasing, a few numbers off)"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "You've only corrected Claude Code once or twice"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "The conversation context is still relevant to what you're doing"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "Start fresh with /clear when:"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "You've corrected the same issue more than twice"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "The conversation has drifted far from your original goal"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "You're switching to a completely different task"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "Claude Code seems confused or keeps repeating the same mistakes"
        },
        {
            "heading": "when-to-iterate-vs-start-fresh",
            "content": "The two-correction rule from earlier is the simplest version of this.\nIf you've told Claude Code the same thing twice and it still isn't getting it right, clear the conversation and write a better initial instruction.\nA clean start with a clearer prompt almost always beats a long conversation full of corrections."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Here's a reference for the conversation management commands from this module:"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Situation"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Command"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "What it does"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Switching to a different task"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "/clear"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Wipes the conversation. CLAUDE.md reloads automatically."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Conversation getting long and slow"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "/compact"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Summarizes the conversation to free up space. Context is preserved in compressed form."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Want to preserve specific details when compacting"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "/compact focus on the file names and column mappings"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Summarizes with instructions about what to keep."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Claude Code changed something you didn't want"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Press Esc twice"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Opens the rewind menu. Restore the conversation, your files, or both."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Picking up where you left off"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "claude --continue"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Resumes your most recent session."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Finding an older session"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "claude --resume"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Shows a list of past sessions to choose from."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Naming a session for later"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "/rename weekly-report"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Gives the session a name you can find with --resume."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Checking what's using context space"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "/context"
        },
        {
            "heading": "when-to-use-each-command",
            "content": "Shows what's loaded in the current conversation."
        },
        {
            "heading": "when-to-use-each-command",
            "content": "You don't need to memorize this table.\nBookmark this page, or better yet, add a reminder to your CLAUDE.md: \"When in doubt about conversation management, the summary is in Module 2, page 8.\""
        },
        {
            "heading": "the-five-command-starter-kit",
            "content": "If you take one thing from this module, make it these five commands:"
        },
        {
            "heading": "the-five-command-starter-kit",
            "content": "/clear — Start fresh. Use it between unrelated tasks."
        },
        {
            "heading": "the-five-command-starter-kit",
            "content": "/compact — Squeeze a long conversation into a shorter summary. Use it when things slow down."
        },
        {
            "heading": "the-five-command-starter-kit",
            "content": "Press Esc twice — Rewind. Undo changes to your conversation, your files, or both."
        },
        {
            "heading": "the-five-command-starter-kit",
            "content": "/rename — Name your session. Use it when you'll want to come back later."
        },
        {
            "heading": "the-five-command-starter-kit",
            "content": "claude --continue — Pick up where you left off."
        },
        {
            "heading": "the-five-command-starter-kit",
            "content": "These five handle most of what you'll run into day to day."
        },
        {
            "heading": "how-it-all-connects",
            "content": "The skills in this module aren't isolated tips.\nThey stack."
        },
        {
            "heading": "how-it-all-connects",
            "content": "Clear instructions (page 2) mean less iteration.\nGood review habits (page 3) catch problems before they snowball.\nSpecific feedback (page 4) gets you to the right result without going in circles.\nThe worked example on page 5 showed what that looks like in practice — catching a bad assumption, naming the problem, tightening the rules.\nConversation management (page 6) keeps each session focused so Claude Code doesn't lose the thread.\nAnd CLAUDE.md (page 7) means you stop wasting the first few minutes of every session re-explaining your project."
        },
        {
            "heading": "how-it-all-connects",
            "content": "The payoff is that getting any one of these right makes the others easier.\nWhen your instructions are specific and your CLAUDE.md handles the background context, you spend less time correcting and more time on the work you actually care about."
        },
        {
            "heading": "a-starting-workflow",
            "content": "Here's a workflow worth trying as you put these skills together.\nIt's not a strict procedure — adapt it as you figure out what fits your tasks."
        },
        {
            "heading": "a-starting-workflow",
            "content": "Before your first session on a project:"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Create a project folder with your files"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Type /init to generate a starter CLAUDE.md"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Edit the CLAUDE.md with your project details and preferences"
        },
        {
            "heading": "a-starting-workflow",
            "content": "At the start of each session:"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Open the terminal and navigate to your project folder"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Type claude to start (or claude --continue to resume)"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Give your instruction using the outcome-first approach from page 2"
        },
        {
            "heading": "a-starting-workflow",
            "content": "During the session:"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Review each result before moving on"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Iterate with specific feedback when needed"
        },
        {
            "heading": "a-starting-workflow",
            "content": "If you've corrected the same thing twice, /clear and rewrite your instruction"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Use /compact if the conversation gets long"
        },
        {
            "heading": "a-starting-workflow",
            "content": "At the end of the session:"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Use /rename to name the session if you'll want to come back"
        },
        {
            "heading": "a-starting-workflow",
            "content": "Update your CLAUDE.md if you learned something new about your project (or tell Claude Code to \"remember\" it)"
        },
        {
            "heading": "a-starting-workflow",
            "content": "After a few sessions, you'll find your own rhythm.\nSome people /clear between every task.\nOthers let conversations run longer and /compact when they need room.\nThere's no wrong approach as long as you're checking results and keeping sessions focused."
        },
        {
            "heading": "whats-ahead",
            "content": "With these conversation skills down, you're ready for the practical half of the course."
        },
        {
            "heading": "whats-ahead",
            "content": "Module 3 is about working with data: opening CSV files, asking questions about your numbers, cleaning up messy spreadsheets, and generating charts and reports.\nFor many people, this is where Claude Code starts paying for itself."
        },
        {
            "heading": "whats-ahead",
            "content": "Everything from this module applies directly.\nYou'll describe what you want from your data in plain language, review the results, iterate when the numbers don't look right, and /clear when you need a fresh start.\nSame skills, more interesting problems."
        }
    ],
    "headings": [
        {
            "id": "what-youve-learned",
            "content": "What you've learned"
        },
        {
            "id": "the-conversation-cycle",
            "content": "The conversation cycle"
        },
        {
            "id": "when-to-iterate-vs-start-fresh",
            "content": "When to iterate vs. start fresh"
        },
        {
            "id": "when-to-use-each-command",
            "content": "When to use each command"
        },
        {
            "id": "the-five-command-starter-kit",
            "content": "The five-command starter kit"
        },
        {
            "id": "how-it-all-connects",
            "content": "How it all connects"
        },
        {
            "id": "a-starting-workflow",
            "content": "A starting workflow"
        },
        {
            "id": "whats-ahead",
            "content": "What's ahead"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#what-youve-learned",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What you've learned"
        })
    },
    {
        depth: 2,
        url: "#the-conversation-cycle",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The conversation cycle"
        })
    },
    {
        depth: 2,
        url: "#when-to-iterate-vs-start-fresh",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "When to iterate vs. start fresh"
        })
    },
    {
        depth: 2,
        url: "#when-to-use-each-command",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "When to use each command"
        })
    },
    {
        depth: 2,
        url: "#the-five-command-starter-kit",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The five-command starter kit"
        })
    },
    {
        depth: 2,
        url: "#how-it-all-connects",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "How it all connects"
        })
    },
    {
        depth: 2,
        url: "#a-starting-workflow",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "A starting workflow"
        })
    },
    {
        depth: 2,
        url: "#whats-ahead",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What's ahead"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        code: "code",
        h2: "h2",
        li: "li",
        ol: "ol",
        p: "p",
        strong: "strong",
        table: "table",
        tbody: "tbody",
        td: "td",
        th: "th",
        thead: "thead",
        tr: "tr",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-youve-learned",
                children: "What you've learned"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This module moved fast.\nYou went from understanding what Claude Code can see in your folders, to giving it clear instructions, to reviewing its work, to iterating when the result isn't quite right, to managing conversations as they grow, to setting up a CLAUDE.md so it remembers your preferences between sessions."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That's everything you need to hold a productive conversation with Claude Code.\nBefore we move on, let's pull it into something you can glance at when you're in the middle of actual work and need a quick answer."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-conversation-cycle",
                children: "The conversation cycle"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Every interaction with Claude Code follows the same loop:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ol, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Give an instruction."
                            }),
                            " Describe what you want in plain language. Focus on the outcome, not the steps."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Review the result."
                            }),
                            " Check what Claude Code did. Open the file, spot-check the numbers, compare to what you expected."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Iterate if needed."
                            }),
                            " Tell Claude Code what to change. Be specific about what's wrong, not that something is wrong in general."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Move on or start fresh."
                            }),
                            " When the result is good enough, move to your next task. If things went sideways, clear the conversation and try again with a better prompt."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This cycle works whether you're cleaning up a spreadsheet, generating a report, or organizing files.\nIt becomes second nature faster than you'd expect."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "when-to-iterate-vs-start-fresh",
                children: "When to iterate vs. start fresh"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Knowing when to keep going in a conversation and when to start over is one of the most useful things you can take from this module."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                    children: "Keep iterating when:"
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "The result is close to what you wanted"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You're making small adjustments (formatting, phrasing, a few numbers off)"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You've only corrected Claude Code once or twice"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "The conversation context is still relevant to what you're doing"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.strong, {
                    children: [
                        "Start fresh with ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                            children: "/clear"
                        }),
                        " when:"
                    ]
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You've corrected the same issue more than twice"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "The conversation has drifted far from your original goal"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You're switching to a completely different task"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Claude Code seems confused or keeps repeating the same mistakes"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The two-correction rule from earlier is the simplest version of this.\nIf you've told Claude Code the same thing twice and it still isn't getting it right, clear the conversation and write a better initial instruction.\nA clean start with a clearer prompt almost always beats a long conversation full of corrections."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "when-to-use-each-command",
                children: "When to use each command"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's a reference for the conversation management commands from this module:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Situation"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Command"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "What it does"
                                })
                            ]
                        })
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Switching to a different task"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/clear"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Wipes the conversation. CLAUDE.md reloads automatically."
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Conversation getting long and slow"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/compact"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Summarizes the conversation to free up space. Context is preserved in compressed form."
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Want to preserve specific details when compacting"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/compact focus on the file names and column mappings"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Summarizes with instructions about what to keep."
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Claude Code changed something you didn't want"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.td, {
                                        children: [
                                            "Press ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                                children: "Esc"
                                            }),
                                            " twice"
                                        ]
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Opens the rewind menu. Restore the conversation, your files, or both."
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Picking up where you left off"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "claude --continue"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Resumes your most recent session."
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Finding an older session"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "claude --resume"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Shows a list of past sessions to choose from."
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Naming a session for later"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/rename weekly-report"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.td, {
                                        children: [
                                            "Gives the session a name you can find with ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                                children: "--resume"
                                            }),
                                            "."
                                        ]
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Checking what's using context space"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/context"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Shows what's loaded in the current conversation."
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You don't need to memorize this table.\nBookmark this page, or better yet, add a reminder to your CLAUDE.md: \"When in doubt about conversation management, the summary is in Module 2, page 8.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-five-command-starter-kit",
                children: "The five-command starter kit"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you take one thing from this module, make it these five commands:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ol, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                    children: "/clear"
                                })
                            }),
                            " — Start fresh. Use it between unrelated tasks."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                    children: "/compact"
                                })
                            }),
                            " — Squeeze a long conversation into a shorter summary. Use it when things slow down."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Press Esc twice"
                            }),
                            " — Rewind. Undo changes to your conversation, your files, or both."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                    children: "/rename"
                                })
                            }),
                            " — Name your session. Use it when you'll want to come back later."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                    children: "claude --continue"
                                })
                            }),
                            " — Pick up where you left off."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "These five handle most of what you'll run into day to day."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "how-it-all-connects",
                children: "How it all connects"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The skills in this module aren't isolated tips.\nThey stack."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Clear instructions (page 2) mean less iteration.\nGood review habits (page 3) catch problems before they snowball.\nSpecific feedback (page 4) gets you to the right result without going in circles.\nThe worked example on page 5 showed what that looks like in practice — catching a bad assumption, naming the problem, tightening the rules.\nConversation management (page 6) keeps each session focused so Claude Code doesn't lose the thread.\nAnd CLAUDE.md (page 7) means you stop wasting the first few minutes of every session re-explaining your project."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The payoff is that getting any one of these right makes the others easier.\nWhen your instructions are specific and your CLAUDE.md handles the background context, you spend less time correcting and more time on the work you actually care about."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "a-starting-workflow",
                children: "A starting workflow"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's a workflow worth trying as you put these skills together.\nIt's not a strict procedure — adapt it as you figure out what fits your tasks."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                    children: "Before your first session on a project:"
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Create a project folder with your files"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            "Type ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/init"
                            }),
                            " to generate a starter CLAUDE.md"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Edit the CLAUDE.md with your project details and preferences"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                    children: "At the start of each session:"
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Open the terminal and navigate to your project folder"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            "Type ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "claude"
                            }),
                            " to start (or ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "claude --continue"
                            }),
                            " to resume)"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Give your instruction using the outcome-first approach from page 2"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                    children: "During the session:"
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Review each result before moving on"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Iterate with specific feedback when needed"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            "If you've corrected the same thing twice, ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/clear"
                            }),
                            " and rewrite your instruction"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            "Use ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/compact"
                            }),
                            " if the conversation gets long"
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                    children: "At the end of the session:"
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            "Use ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/rename"
                            }),
                            " to name the session if you'll want to come back"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Update your CLAUDE.md if you learned something new about your project (or tell Claude Code to \"remember\" it)"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "After a few sessions, you'll find your own rhythm.\nSome people ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    " between every task.\nOthers let conversations run longer and ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/compact"
                    }),
                    " when they need room.\nThere's no wrong approach as long as you're checking results and keeping sessions focused."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "whats-ahead",
                children: "What's ahead"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "With these conversation skills down, you're ready for the practical half of the course."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Module 3 is about working with data: opening CSV files, asking questions about your numbers, cleaning up messy spreadsheets, and generating charts and reports.\nFor many people, this is where Claude Code starts paying for itself."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Everything from this module applies directly.\nYou'll describe what you want from your data in plain language, review the results, iterate when the numbers don't look right, and ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    " when you need a fresh start.\nSame skills, more interesting problems."
                ]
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/07-keeping-context-with-claude-md.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "Keeping Context with CLAUDE.md",
    "description": "How to create a CLAUDE.md file so Claude Code remembers your project details, preferences, and rules across every session.",
    "module": 2,
    "page": 7,
    "section": "2.7",
    "topic": "Using CLAUDE.md to give Claude Code persistent memory about your project"
};
let structuredData = {
    "contents": [
        {
            "heading": "the-forgetting-problem",
            "content": "You've learned how to manage conversations: when to clear, when to compact, how to resume sessions.\nBut there's a gap none of those commands solve."
        },
        {
            "heading": "the-forgetting-problem",
            "content": "Every time you start a new conversation, Claude Code starts fresh.\nIt doesn't remember that you prefer bullet points over numbered lists.\nIt doesn't remember that your team calls the product \"Relay\" and not \"the app.\"\nIt doesn't remember that the sales data lives in the reports/ folder and the customer data lives in crm-exports/."
        },
        {
            "heading": "the-forgetting-problem",
            "content": "If you've used Claude Code for a few days, you've probably caught yourself typing the same background information over and over.\n\"This is a marketing project for a B2B SaaS product...\"\n\"I'm an analyst on the growth team...\"\n\"The CSV files use semicolons as separators, not commas...\""
        },
        {
            "heading": "the-forgetting-problem",
            "content": "That repetition is wasted effort.\nThere's a better way."
        },
        {
            "heading": "what-claudemd-is",
            "content": "CLAUDE.md is a plain text file that lives in your project folder.\nClaude Code reads it automatically at the start of every conversation.\nYou don't have to tell Claude Code to look at it.\nYou don't have to paste anything.\nIt loads on its own."
        },
        {
            "heading": "what-claudemd-is",
            "content": "Think of it as a one-page briefing document.\nIf you were handing off your project to a colleague who had never seen it, what would you put on a single sheet of paper?\nWhatever gets them up to speed fast, that's your CLAUDE.md."
        },
        {
            "heading": "what-claudemd-is",
            "content": "Dan Shipper at Every.to describes the difference between the web-based Claude chat and Claude Code this way: the web app is like a hotel room.\nClean, comfortable, but you start fresh every visit.\nClaude Code is more like your own apartment.\nYour files are there, your setup is there, your preferences persist.\nCLAUDE.md is what makes the apartment feel like yours.\nThe labels on the drawers, the house rules on the fridge, the notes on the desk."
        },
        {
            "heading": "creating-your-first-claudemd",
            "content": "The fastest way to start is with the /init command.\nType it during a Claude Code conversation:"
        },
        {
            "heading": "creating-your-first-claudemd",
            "content": "Claude Code scans your project folder, looks at what's in it, and creates a starter CLAUDE.md file."
        },
        {
            "heading": "creating-your-first-claudemd",
            "content": "The auto-generated version is a starting point, not a finished product.\nIt tends to include more than you need.\nRead through it and cut anything that isn't useful.\nDeleting lines is easier than writing from scratch."
        },
        {
            "heading": "creating-your-first-claudemd",
            "content": "You can also create a CLAUDE.md by hand.\nIt's a plain text file, nothing fancy.\nCreate a file called CLAUDE.md in the root of your project folder (the folder where you start Claude Code) and write whatever you want Claude Code to remember."
        },
        {
            "heading": "creating-your-first-claudemd",
            "content": "Heads up: The filename matters. It must be CLAUDE.md exactly, with CLAUDE in uppercase and .md in lowercase. A file named claude.md or Claude.md won't be picked up."
        },
        {
            "heading": "what-to-put-in-it",
            "content": "For non-developer projects, your CLAUDE.md should cover four things: what this project is, what terminology to use, how you like to work, and what the folder structure looks like."
        },
        {
            "heading": "what-to-put-in-it",
            "content": "Here's an example for a marketing analyst's project:"
        },
        {
            "heading": "what-to-put-in-it",
            "content": "About 25 lines.\nClaude Code reads this at the start of every conversation and knows exactly what it's working with."
        },
        {
            "heading": "what-to-put-in-it",
            "content": "No more explaining what Relay is.\nNo more reminding it about your formatting preferences.\nNo more pointing it at the right folder."
        },
        {
            "heading": "what-not-to-put-in-it",
            "content": "CLAUDE.md works best when it's short and focused.\nA useful test: if Claude Code should know something six months from now, put it in CLAUDE.md.\nIf it changes week to week, keep it in your conversation prompts instead."
        },
        {
            "heading": "what-not-to-put-in-it",
            "content": "Leave out:"
        },
        {
            "heading": "what-not-to-put-in-it",
            "content": "Today's specific tasks (\"analyze the January report\")"
        },
        {
            "heading": "what-not-to-put-in-it",
            "content": "Temporary deadlines or sprint goals"
        },
        {
            "heading": "what-not-to-put-in-it",
            "content": "Passwords, API keys, or sensitive data"
        },
        {
            "heading": "what-not-to-put-in-it",
            "content": "Information that Claude Code can figure out by reading your files"
        },
        {
            "heading": "what-not-to-put-in-it",
            "content": "That last point matters.\nYou don't need to list every file in your project.\nClaude Code can see your files.\nYou only need to explain things that aren't obvious from the files themselves, like what \"MQL\" stands for, or that reports go to the VP of Marketing."
        },
        {
            "heading": "what-not-to-put-in-it",
            "content": "Anthropic's own guidance is direct: for each line in your CLAUDE.md, ask yourself, \"Would removing this cause Claude Code to make a mistake?\"\nIf the answer is no, cut it."
        },
        {
            "heading": "how-long-it-should-be",
            "content": "Short.\nUnder a page of text.\nMost effective CLAUDE.md files run 20 to 100 lines."
        },
        {
            "heading": "how-long-it-should-be",
            "content": "This might seem counterintuitive.\nWouldn't more instructions be better?\nNo.\nEvery instruction in your CLAUDE.md competes for Claude Code's attention.\nWhen the file gets long, important rules get buried.\nA tight 50-line CLAUDE.md where every line matters will outperform an 800-line version that tries to cover every scenario."
        },
        {
            "heading": "how-long-it-should-be",
            "content": "If your CLAUDE.md grows past 100 lines, prune it.\nRemove anything Claude Code already does correctly without being told.\nRemove anything that's obvious from your file and folder names.\nKeep only what Claude Code can't figure out on its own."
        },
        {
            "heading": "it-survives-everything",
            "content": "Remember the conversation management tools from the last page?\nCLAUDE.md works with all of them."
        },
        {
            "heading": "it-survives-everything",
            "content": "When you use /clear, the conversation resets but your CLAUDE.md reloads automatically.\nWhen you use /compact, your CLAUDE.md stays intact.\nWhen you start a new session tomorrow, your CLAUDE.md loads fresh.\nWhen you resume an old session with claude --continue, it's there too."
        },
        {
            "heading": "it-survives-everything",
            "content": "Conversations come and go.\nCLAUDE.md persists.\nThat's the whole point."
        },
        {
            "heading": "auto-memory",
            "content": "Claude Code also remembers things on its own."
        },
        {
            "heading": "auto-memory",
            "content": "As you work, it can save notes to itself about your project: patterns it notices, preferences you express, things that worked or didn't.\nThis is called auto memory."
        },
        {
            "heading": "auto-memory",
            "content": "You can also tell Claude Code to remember things directly:"
        },
        {
            "heading": "auto-memory",
            "content": "Claude Code saves this note and loads it in future sessions."
        },
        {
            "heading": "auto-memory",
            "content": "Auto memory is separate from your CLAUDE.md.\nCLAUDE.md is the instructions you write for Claude Code.\nAuto memory is the notes Claude Code writes for itself.\nBoth load at the start of each session."
        },
        {
            "heading": "auto-memory",
            "content": "You don't need to manage auto memory actively.\nIt happens in the background.\nBut if you want to see or edit what Claude Code has remembered, type:"
        },
        {
            "heading": "auto-memory",
            "content": "This opens a list of all your memory files, including your CLAUDE.md, so you can review or change them."
        },
        {
            "heading": "editing-your-claudemd-over-time",
            "content": "Your CLAUDE.md isn't a set-it-and-forget-it file.\nAs your project evolves, update it."
        },
        {
            "heading": "editing-your-claudemd-over-time",
            "content": "Added a new data source?\nAdd it to the folder structure section.\nChanged your reporting format?\nUpdate the preferences.\nStopped working with one team and started working with another?\nAdjust the project description."
        },
        {
            "heading": "editing-your-claudemd-over-time",
            "content": "The /memory command is the easiest way to open and edit your CLAUDE.md during a session.\nYou can also edit the file directly in any text editor, since it's a plain text file on your computer."
        },
        {
            "heading": "editing-your-claudemd-over-time",
            "content": "A good habit: every few weeks, skim your CLAUDE.md and ask whether it still reflects how you work.\nRemove anything that's no longer true.\nAdd anything you've been repeating in every conversation."
        },
        {
            "heading": "whats-next",
            "content": "You now have the full toolkit for communicating with Claude Code: giving good instructions, reviewing results, iterating, managing conversations, and keeping context across sessions with CLAUDE.md."
        },
        {
            "heading": "whats-next",
            "content": "Next, we'll bring everything together with a summary of what you've learned in this module and a decision guide for when to use each technique.\nAfter that, an exercise to practice these skills with a real task."
        }
    ],
    "headings": [
        {
            "id": "the-forgetting-problem",
            "content": "The forgetting problem"
        },
        {
            "id": "what-claudemd-is",
            "content": "What CLAUDE.md is"
        },
        {
            "id": "creating-your-first-claudemd",
            "content": "Creating your first CLAUDE.md"
        },
        {
            "id": "what-to-put-in-it",
            "content": "What to put in it"
        },
        {
            "id": "what-not-to-put-in-it",
            "content": "What NOT to put in it"
        },
        {
            "id": "how-long-it-should-be",
            "content": "How long it should be"
        },
        {
            "id": "it-survives-everything",
            "content": "It survives everything"
        },
        {
            "id": "auto-memory",
            "content": "Auto memory"
        },
        {
            "id": "editing-your-claudemd-over-time",
            "content": "Editing your CLAUDE.md over time"
        },
        {
            "id": "whats-next",
            "content": "What's next"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#the-forgetting-problem",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The forgetting problem"
        })
    },
    {
        depth: 2,
        url: "#what-claudemd-is",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What CLAUDE.md is"
        })
    },
    {
        depth: 2,
        url: "#creating-your-first-claudemd",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Creating your first CLAUDE.md"
        })
    },
    {
        depth: 2,
        url: "#what-to-put-in-it",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What to put in it"
        })
    },
    {
        depth: 2,
        url: "#what-not-to-put-in-it",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What NOT to put in it"
        })
    },
    {
        depth: 2,
        url: "#how-long-it-should-be",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "How long it should be"
        })
    },
    {
        depth: 2,
        url: "#it-survives-everything",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "It survives everything"
        })
    },
    {
        depth: 2,
        url: "#auto-memory",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Auto memory"
        })
    },
    {
        depth: 2,
        url: "#editing-your-claudemd-over-time",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Editing your CLAUDE.md over time"
        })
    },
    {
        depth: 2,
        url: "#whats-next",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What's next"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        blockquote: "blockquote",
        code: "code",
        h2: "h2",
        li: "li",
        p: "p",
        pre: "pre",
        span: "span",
        strong: "strong",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-forgetting-problem",
                children: "The forgetting problem"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You've learned how to manage conversations: when to clear, when to compact, how to resume sessions.\nBut there's a gap none of those commands solve."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Every time you start a new conversation, Claude Code starts fresh.\nIt doesn't remember that you prefer bullet points over numbered lists.\nIt doesn't remember that your team calls the product \"Relay\" and not \"the app.\"\nIt doesn't remember that the sales data lives in the ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "reports/"
                    }),
                    " folder and the customer data lives in ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "crm-exports/"
                    }),
                    "."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you've used Claude Code for a few days, you've probably caught yourself typing the same background information over and over.\n\"This is a marketing project for a B2B SaaS product...\"\n\"I'm an analyst on the growth team...\"\n\"The CSV files use semicolons as separators, not commas...\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That repetition is wasted effort.\nThere's a better way."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-claudemd-is",
                children: "What CLAUDE.md is"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "CLAUDE.md is a plain text file that lives in your project folder.\nClaude Code reads it automatically at the start of every conversation.\nYou don't have to tell Claude Code to look at it.\nYou don't have to paste anything.\nIt loads on its own."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Think of it as a one-page briefing document.\nIf you were handing off your project to a colleague who had never seen it, what would you put on a single sheet of paper?\nWhatever gets them up to speed fast, that's your CLAUDE.md."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Dan Shipper at Every.to describes the difference between the web-based Claude chat and Claude Code this way: the web app is like a hotel room.\nClean, comfortable, but you start fresh every visit.\nClaude Code is more like your own apartment.\nYour files are there, your setup is there, your preferences persist.\nCLAUDE.md is what makes the apartment feel like yours.\nThe labels on the drawers, the house rules on the fridge, the notes on the desk."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "creating-your-first-claudemd",
                children: "Creating your first CLAUDE.md"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "The fastest way to start is with the ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/init"
                    }),
                    " command.\nType it during a Claude Code conversation:"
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
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                            className: "line",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                children: "/init"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code scans your project folder, looks at what's in it, and creates a starter CLAUDE.md file."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The auto-generated version is a starting point, not a finished product.\nIt tends to include more than you need.\nRead through it and cut anything that isn't useful.\nDeleting lines is easier than writing from scratch."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "You can also create a CLAUDE.md by hand.\nIt's a plain text file, nothing fancy.\nCreate a file called ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "CLAUDE.md"
                    }),
                    " in the root of your project folder (the folder where you start Claude Code) and write whatever you want Claude Code to remember."
                ]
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
                            " The filename matters. It must be ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "CLAUDE.md"
                            }),
                            " exactly, with CLAUDE in uppercase and .md in lowercase. A file named ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "claude.md"
                            }),
                            " or ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "Claude.md"
                            }),
                            " won't be picked up."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-to-put-in-it",
                children: "What to put in it"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "For non-developer projects, your CLAUDE.md should cover four things: what this project is, what terminology to use, how you like to work, and what the folder structure looks like."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's an example for a marketing analyst's project:"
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
                                    style: {
                                        "--shiki-light": "#005CC5",
                                        "--shiki-light-font-weight": "bold",
                                        "--shiki-dark": "#79B8FF",
                                        "--shiki-dark-font-weight": "bold"
                                    },
                                    children: "# Marketing Analytics Project"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line"
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    style: {
                                        "--shiki-light": "#005CC5",
                                        "--shiki-light-font-weight": "bold",
                                        "--shiki-dark": "#79B8FF",
                                        "--shiki-dark-font-weight": "bold"
                                    },
                                    children: "## What this is"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    style: {
                                        "--shiki-light": "#24292E",
                                        "--shiki-dark": "#E1E4E8"
                                    },
                                    children: "Quarterly campaign performance analysis for Relay (our B2B project management tool)."
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    style: {
                                        "--shiki-light": "#24292E",
                                        "--shiki-dark": "#E1E4E8"
                                    },
                                    children: "Data comes from HubSpot exports (CSV) and Google Analytics reports (CSV)."
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    style: {
                                        "--shiki-light": "#24292E",
                                        "--shiki-dark": "#E1E4E8"
                                    },
                                    children: "Reports go to the VP of Marketing."
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line"
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    style: {
                                        "--shiki-light": "#005CC5",
                                        "--shiki-light-font-weight": "bold",
                                        "--shiki-dark": "#79B8FF",
                                        "--shiki-dark-font-weight": "bold"
                                    },
                                    children: "## Terminology"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " The product is called \"Relay\" — not \"the app\" or \"the platform\""
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " \"MQLs\" = Marketing Qualified Leads"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " \"CAC\" = Customer Acquisition Cost"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " \"Pipeline\" refers to sales pipeline, not data pipeline"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line"
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    style: {
                                        "--shiki-light": "#005CC5",
                                        "--shiki-light-font-weight": "bold",
                                        "--shiki-dark": "#79B8FF",
                                        "--shiki-dark-font-weight": "bold"
                                    },
                                    children: "## Preferences"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " Use bullet points, not numbered lists"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " Reports should be professional but conversational (not academic)"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " Always show dollar amounts with two decimal places"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " When comparing time periods, show both the absolute numbers and the percentage change"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line"
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    style: {
                                        "--shiki-light": "#005CC5",
                                        "--shiki-light-font-weight": "bold",
                                        "--shiki-dark": "#79B8FF",
                                        "--shiki-dark-font-weight": "bold"
                                    },
                                    children: "## Folder structure"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " /data — raw CSV exports from HubSpot and Google Analytics"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " /reports — finished analysis and summaries"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " /charts — generated visualizations"
                                    })
                                ]
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.span, {
                                className: "line",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#E36209",
                                            "--shiki-dark": "#FFAB70"
                                        },
                                        children: "-"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                        style: {
                                            "--shiki-light": "#24292E",
                                            "--shiki-dark": "#E1E4E8"
                                        },
                                        children: " /archive — old data from previous quarters"
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "About 25 lines.\nClaude Code reads this at the start of every conversation and knows exactly what it's working with."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "No more explaining what Relay is.\nNo more reminding it about your formatting preferences.\nNo more pointing it at the right folder."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-not-to-put-in-it",
                children: "What NOT to put in it"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "CLAUDE.md works best when it's short and focused.\nA useful test: if Claude Code should know something six months from now, put it in CLAUDE.md.\nIf it changes week to week, keep it in your conversation prompts instead."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                    children: "Leave out:"
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Today's specific tasks (\"analyze the January report\")"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Temporary deadlines or sprint goals"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Passwords, API keys, or sensitive data"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Information that Claude Code can figure out by reading your files"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That last point matters.\nYou don't need to list every file in your project.\nClaude Code can see your files.\nYou only need to explain things that aren't obvious from the files themselves, like what \"MQL\" stands for, or that reports go to the VP of Marketing."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Anthropic's own guidance is direct: for each line in your CLAUDE.md, ask yourself, \"Would removing this cause Claude Code to make a mistake?\"\nIf the answer is no, cut it."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "how-long-it-should-be",
                children: "How long it should be"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Short.\nUnder a page of text.\nMost effective CLAUDE.md files run 20 to 100 lines."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This might seem counterintuitive.\nWouldn't more instructions be better?\nNo.\nEvery instruction in your CLAUDE.md competes for Claude Code's attention.\nWhen the file gets long, important rules get buried.\nA tight 50-line CLAUDE.md where every line matters will outperform an 800-line version that tries to cover every scenario."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If your CLAUDE.md grows past 100 lines, prune it.\nRemove anything Claude Code already does correctly without being told.\nRemove anything that's obvious from your file and folder names.\nKeep only what Claude Code can't figure out on its own."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "it-survives-everything",
                children: "It survives everything"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Remember the conversation management tools from the last page?\nCLAUDE.md works with all of them."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "When you use ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    ", the conversation resets but your CLAUDE.md reloads automatically.\nWhen you use ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/compact"
                    }),
                    ", your CLAUDE.md stays intact.\nWhen you start a new session tomorrow, your CLAUDE.md loads fresh.\nWhen you resume an old session with ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "claude --continue"
                    }),
                    ", it's there too."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Conversations come and go.\nCLAUDE.md persists.\nThat's the whole point."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "auto-memory",
                children: "Auto memory"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code also remembers things on its own."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "As you work, it can save notes to itself about your project: patterns it notices, preferences you express, things that worked or didn't.\nThis is called ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "auto memory"
                    }),
                    "."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can also tell Claude Code to remember things directly:"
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
                                children: "Remember that the HubSpot exports use semicolons as separators, not commas."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code saves this note and loads it in future sessions."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Auto memory is separate from your CLAUDE.md.\nCLAUDE.md is the instructions you write for Claude Code.\nAuto memory is the notes Claude Code writes for itself.\nBoth load at the start of each session."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You don't need to manage auto memory actively.\nIt happens in the background.\nBut if you want to see or edit what Claude Code has remembered, type:"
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
                                children: "/memory"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This opens a list of all your memory files, including your CLAUDE.md, so you can review or change them."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "editing-your-claudemd-over-time",
                children: "Editing your CLAUDE.md over time"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Your CLAUDE.md isn't a set-it-and-forget-it file.\nAs your project evolves, update it."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Added a new data source?\nAdd it to the folder structure section.\nChanged your reporting format?\nUpdate the preferences.\nStopped working with one team and started working with another?\nAdjust the project description."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "The ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/memory"
                    }),
                    " command is the easiest way to open and edit your CLAUDE.md during a session.\nYou can also edit the file directly in any text editor, since it's a plain text file on your computer."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "A good habit: every few weeks, skim your CLAUDE.md and ask whether it still reflects how you work.\nRemove anything that's no longer true.\nAdd anything you've been repeating in every conversation."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "whats-next",
                children: "What's next"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You now have the full toolkit for communicating with Claude Code: giving good instructions, reviewing results, iterating, managing conversations, and keeping context across sessions with CLAUDE.md."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Next, we'll bring everything together with a summary of what you've learned in this module and a decision guide for when to use each technique.\nAfter that, an exercise to practice these skills with a real task."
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/06-managing-conversations.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "Managing Conversations",
    "description": "How to keep conversations focused, start fresh between tasks, and organize your sessions for easy retrieval.",
    "module": 2,
    "page": 6,
    "section": "2.6",
    "topic": "Managing conversation length, clearing context, compacting, resuming sessions, and naming them"
};
let structuredData = {
    "contents": [
        {
            "heading": "conversations-have-a-memory-limit",
            "content": "Every conversation with Claude Code has a limited amount of working memory.\nEverything you type, every file Claude Code reads, every result it shows you. All of it fills the same shared space.\nThink of it like a whiteboard in a conference room.\nAt the start of a meeting, the board is clean and there's plenty of room.\nAs the meeting goes on, you fill it with notes, diagrams, and action items.\nEventually there's no space left to write anything new."
        },
        {
            "heading": "conversations-have-a-memory-limit",
            "content": "Claude Code works the same way.\nA fresh conversation is a clean whiteboard.\nAs you work, the conversation fills up with your instructions, Claude Code's responses, file contents, and command output.\nWhen it gets full, Claude Code starts losing track of earlier details.\nInstructions you gave at the beginning get overlooked.\nResults become less accurate."
        },
        {
            "heading": "conversations-have-a-memory-limit",
            "content": "This isn't a bug.\nIt's a built-in constraint of how AI conversations work.\nThe good news: once you understand it, managing it is straightforward."
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "You've already seen /clear in earlier pages.\nHere's the full picture."
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "/clear wipes the conversation and starts from scratch.\nIt's like erasing the whiteboard completely.\nYour files aren't affected. Nothing on your computer changes.\nOnly the conversation resets."
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "The most important habit to build: use /clear between unrelated tasks."
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "If you just finished analyzing a sales report and now want to rename some files, those are two different tasks.\nThe sales analysis is still taking up space on the whiteboard, but it has nothing to do with renaming files.\nClear it out."
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "That's it.\nOne command.\nClaude Code starts fresh, and your next prompt gets a clean whiteboard to work with."
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "Tip: Your CLAUDE.md file (covered in the next page) is automatically reloaded after every /clear. Preferences you've saved there carry over, even though the conversation itself resets."
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "When to /clear:"
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "You're switching to a different task"
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "Claude Code keeps making the same mistake despite corrections (the two-correction rule from earlier)"
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "The conversation feels unfocused, like Claude Code is mixing up details from different topics"
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "You've been working for a while and results seem less sharp than when you started"
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "When NOT to /clear:"
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "You're still refining the same task (keep iterating instead)"
        },
        {
            "heading": "starting-fresh-with-clear",
            "content": "You need Claude Code to remember what it just did (the context will be lost)"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "Sometimes you've been working on a task for a while and the whiteboard is getting full, but you're not done yet.\nYou don't want to clear everything because you'd lose your progress."
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "That's what /compact is for."
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "/compact asks Claude Code to summarize the conversation so far and replace the full history with that summary.\nIt's like taking a photo of the whiteboard, erasing it, and writing a condensed version of the key points.\nYou keep working in the same conversation, but with more room."
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "You can also tell Claude Code what to focus on when compacting:"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "This helps Claude Code keep the details that matter and let go of the rest."
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "Tip: Claude Code also compacts automatically when the conversation gets very long. If you notice a brief pause and a message about summarizing, that's auto-compaction. Your CLAUDE.md file can include instructions for what to preserve during compaction. More on that in the next page."
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "/clear vs. /compact — when to use which:"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "Situation"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "Use"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "Switching to a completely different task"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "/clear"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "Same task, but the conversation is getting long"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "/compact"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "Claude Code keeps repeating the same mistake"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "/clear (start fresh with a better prompt)"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "You finished one phase and want to start the next"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "/compact with focus instructions"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "You're not sure"
        },
        {
            "heading": "compacting-instead-of-clearing",
            "content": "/clear is almost always the safer choice"
        },
        {
            "heading": "picking-up-where-you-left-off",
            "content": "When you close Claude Code and open it again later, you get a fresh conversation.\nIt doesn't remember what you were working on yesterday."
        },
        {
            "heading": "picking-up-where-you-left-off",
            "content": "But your previous conversations aren't gone.\nClaude Code saves them automatically.\nYou can go back to any previous session and continue from where you stopped."
        },
        {
            "heading": "picking-up-where-you-left-off",
            "content": "To resume your most recent conversation:"
        },
        {
            "heading": "picking-up-where-you-left-off",
            "content": "This picks up right where you left off.\nYour full conversation history is restored: your messages, Claude Code's responses, all of it."
        },
        {
            "heading": "picking-up-where-you-left-off",
            "content": "If you have several past conversations and want to pick a specific one:"
        },
        {
            "heading": "picking-up-where-you-left-off",
            "content": "This opens a list of your recent sessions.\nYou can scroll through them, see what each one was about, and select the one you want to continue."
        },
        {
            "heading": "picking-up-where-you-left-off",
            "content": "Tip: When you resume a session, Claude Code will ask you to re-approve permissions for file changes and commands. It doesn't assume you still want those permissions from a previous day."
        },
        {
            "heading": "naming-your-sessions",
            "content": "By default, Claude Code identifies sessions by when they started and what you first asked about.\nThat works fine when you have two or three sessions.\nIt gets confusing when you have twenty."
        },
        {
            "heading": "naming-your-sessions",
            "content": "You can give a session a name that makes it easy to find later:"
        },
        {
            "heading": "naming-your-sessions",
            "content": "Now instead of scanning a list of timestamps, you can jump straight to that session:"
        },
        {
            "heading": "naming-your-sessions",
            "content": "Name your sessions the way you'd name a folder — short, descriptive, and based on the task:"
        },
        {
            "heading": "naming-your-sessions",
            "content": "sales-data-cleanup"
        },
        {
            "heading": "naming-your-sessions",
            "content": "onboarding-doc"
        },
        {
            "heading": "naming-your-sessions",
            "content": "quarterly-review"
        },
        {
            "heading": "naming-your-sessions",
            "content": "marketing-assets"
        },
        {
            "heading": "naming-your-sessions",
            "content": "Tip: Think of named sessions like bookmarks. If you're doing a task you'll come back to over several days, name it. If it's a quick one-off, don't bother."
        },
        {
            "heading": "the-one-task-per-session-rule",
            "content": "Here's the single most important conversation management habit: one task per session."
        },
        {
            "heading": "the-one-task-per-session-rule",
            "content": "Mixing unrelated tasks in the same conversation is the fastest way to get poor results.\nClaude Code's official documentation calls this the \"kitchen sink session.\"\nYou start analyzing data, then ask about renaming files, then go back to the data.\nBy that point Claude Code is juggling three different contexts and doing none of them well."
        },
        {
            "heading": "the-one-task-per-session-rule",
            "content": "The fix is straightforward:"
        },
        {
            "heading": "the-one-task-per-session-rule",
            "content": "Start a task"
        },
        {
            "heading": "the-one-task-per-session-rule",
            "content": "Work on it until it's done (or you've reached a good stopping point)"
        },
        {
            "heading": "the-one-task-per-session-rule",
            "content": "/clear or close Claude Code"
        },
        {
            "heading": "the-one-task-per-session-rule",
            "content": "Start the next task fresh"
        },
        {
            "heading": "the-one-task-per-session-rule",
            "content": "If you have a large task with multiple phases, you can use /compact between phases instead of /clear.\nBut the principle holds: keep each conversation focused on one thing."
        },
        {
            "heading": "checking-whats-in-your-conversation",
            "content": "If you're not sure how much space your conversation is using, you can check:"
        },
        {
            "heading": "checking-whats-in-your-conversation",
            "content": "This gives you a visual snapshot of how full the conversation is.\nIt won't itemize every file and message, but it tells you whether you're near the limit."
        },
        {
            "heading": "checking-whats-in-your-conversation",
            "content": "If Claude Code seems to be getting less accurate or missing instructions, check /context first.\nThe answer is often that the whiteboard is full and it's time to /clear or /compact."
        },
        {
            "heading": "quick-reference",
            "content": "Here are the conversation management commands you'll use most:"
        },
        {
            "heading": "quick-reference",
            "content": "Command"
        },
        {
            "heading": "quick-reference",
            "content": "What it does"
        },
        {
            "heading": "quick-reference",
            "content": "/clear"
        },
        {
            "heading": "quick-reference",
            "content": "Wipes the conversation, starts fresh"
        },
        {
            "heading": "quick-reference",
            "content": "/compact"
        },
        {
            "heading": "quick-reference",
            "content": "Summarizes the conversation to free up space"
        },
        {
            "heading": "quick-reference",
            "content": "/compact [focus]"
        },
        {
            "heading": "quick-reference",
            "content": "Summarizes with specific instructions on what to keep"
        },
        {
            "heading": "quick-reference",
            "content": "/context"
        },
        {
            "heading": "quick-reference",
            "content": "Shows what's using space in your conversation"
        },
        {
            "heading": "quick-reference",
            "content": "/rename [name]"
        },
        {
            "heading": "quick-reference",
            "content": "Names the current session for easy retrieval"
        },
        {
            "heading": "quick-reference",
            "content": "claude --continue"
        },
        {
            "heading": "quick-reference",
            "content": "Resumes your most recent session"
        },
        {
            "heading": "quick-reference",
            "content": "claude --resume"
        },
        {
            "heading": "quick-reference",
            "content": "Shows a list of past sessions to choose from"
        },
        {
            "heading": "quick-reference",
            "content": "claude --resume [name]"
        },
        {
            "heading": "quick-reference",
            "content": "Resumes a specific named session"
        },
        {
            "heading": "whats-next",
            "content": "You know how to keep conversations focused and organize them over time.\nBut there's one piece missing: Claude Code forgets everything between sessions.\nNext, we'll solve that with CLAUDE.md, a file that gives Claude Code lasting memory about your project and how you like to work."
        }
    ],
    "headings": [
        {
            "id": "conversations-have-a-memory-limit",
            "content": "Conversations have a memory limit"
        },
        {
            "id": "starting-fresh-with-clear",
            "content": "Starting fresh with /clear"
        },
        {
            "id": "compacting-instead-of-clearing",
            "content": "Compacting instead of clearing"
        },
        {
            "id": "picking-up-where-you-left-off",
            "content": "Picking up where you left off"
        },
        {
            "id": "naming-your-sessions",
            "content": "Naming your sessions"
        },
        {
            "id": "the-one-task-per-session-rule",
            "content": "The one-task-per-session rule"
        },
        {
            "id": "checking-whats-in-your-conversation",
            "content": "Checking what's in your conversation"
        },
        {
            "id": "quick-reference",
            "content": "Quick reference"
        },
        {
            "id": "whats-next",
            "content": "What's next"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#conversations-have-a-memory-limit",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Conversations have a memory limit"
        })
    },
    {
        depth: 2,
        url: "#starting-fresh-with-clear",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                "Starting fresh with ",
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])("code", {
                    children: "/clear"
                })
            ]
        })
    },
    {
        depth: 2,
        url: "#compacting-instead-of-clearing",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Compacting instead of clearing"
        })
    },
    {
        depth: 2,
        url: "#picking-up-where-you-left-off",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Picking up where you left off"
        })
    },
    {
        depth: 2,
        url: "#naming-your-sessions",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Naming your sessions"
        })
    },
    {
        depth: 2,
        url: "#the-one-task-per-session-rule",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The one-task-per-session rule"
        })
    },
    {
        depth: 2,
        url: "#checking-whats-in-your-conversation",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Checking what's in your conversation"
        })
    },
    {
        depth: 2,
        url: "#quick-reference",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Quick reference"
        })
    },
    {
        depth: 2,
        url: "#whats-next",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What's next"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        blockquote: "blockquote",
        code: "code",
        h2: "h2",
        li: "li",
        ol: "ol",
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
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "conversations-have-a-memory-limit",
                children: "Conversations have a memory limit"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Every conversation with Claude Code has a limited amount of working memory.\nEverything you type, every file Claude Code reads, every result it shows you. All of it fills the same shared space.\nThink of it like a whiteboard in a conference room.\nAt the start of a meeting, the board is clean and there's plenty of room.\nAs the meeting goes on, you fill it with notes, diagrams, and action items.\nEventually there's no space left to write anything new."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code works the same way.\nA fresh conversation is a clean whiteboard.\nAs you work, the conversation fills up with your instructions, Claude Code's responses, file contents, and command output.\nWhen it gets full, Claude Code starts losing track of earlier details.\nInstructions you gave at the beginning get overlooked.\nResults become less accurate."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This isn't a bug.\nIt's a built-in constraint of how AI conversations work.\nThe good news: once you understand it, managing it is straightforward."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.h2, {
                id: "starting-fresh-with-clear",
                children: [
                    "Starting fresh with ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "You've already seen ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    " in earlier pages.\nHere's the full picture."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    " wipes the conversation and starts from scratch.\nIt's like erasing the whiteboard completely.\nYour files aren't affected. Nothing on your computer changes.\nOnly the conversation resets."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "The most important habit to build: ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.strong, {
                        children: [
                            "use ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/clear"
                            }),
                            " between unrelated tasks."
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you just finished analyzing a sales report and now want to rename some files, those are two different tasks.\nThe sales analysis is still taking up space on the whiteboard, but it has nothing to do with renaming files.\nClear it out."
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
                                children: "/clear"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That's it.\nOne command.\nClaude Code starts fresh, and your next prompt gets a clean whiteboard to work with."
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
                            " Your CLAUDE.md file (covered in the next page) is automatically reloaded after every ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/clear"
                            }),
                            ". Preferences you've saved there carry over, even though the conversation itself resets."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "When to ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    ":"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You're switching to a different task"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Claude Code keeps making the same mistake despite corrections (the two-correction rule from earlier)"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "The conversation feels unfocused, like Claude Code is mixing up details from different topics"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You've been working for a while and results seem less sharp than when you started"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "When NOT to ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    ":"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You're still refining the same task (keep iterating instead)"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You need Claude Code to remember what it just did (the context will be lost)"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "compacting-instead-of-clearing",
                children: "Compacting instead of clearing"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Sometimes you've been working on a task for a while and the whiteboard is getting full, but you're not done yet.\nYou don't want to clear everything because you'd lose your progress."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "That's what ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/compact"
                    }),
                    " is for."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/compact"
                    }),
                    " asks Claude Code to summarize the conversation so far and replace the full history with that summary.\nIt's like taking a photo of the whiteboard, erasing it, and writing a condensed version of the key points.\nYou keep working in the same conversation, but with more room."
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
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                            className: "line",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                children: "/compact"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can also tell Claude Code what to focus on when compacting:"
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
                                children: "/compact focus on the data cleaning steps we agreed on"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This helps Claude Code keep the details that matter and let go of the rest."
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
                            " Claude Code also compacts automatically when the conversation gets very long. If you notice a brief pause and a message about summarizing, that's auto-compaction. Your CLAUDE.md file can include instructions for what to preserve during compaction. More on that in the next page."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.strong, {
                    children: [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                            children: "/clear"
                        }),
                        " vs. ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                            children: "/compact"
                        }),
                        " — when to use which:"
                    ]
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Situation"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Use"
                                })
                            ]
                        })
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Switching to a completely different task"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/clear"
                                        })
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Same task, but the conversation is getting long"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/compact"
                                        })
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Claude Code keeps repeating the same mistake"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.td, {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                                children: "/clear"
                                            }),
                                            " (start fresh with a better prompt)"
                                        ]
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "You finished one phase and want to start the next"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.td, {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                                children: "/compact"
                                            }),
                                            " with focus instructions"
                                        ]
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "You're not sure"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.td, {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                                children: "/clear"
                                            }),
                                            " is almost always the safer choice"
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "picking-up-where-you-left-off",
                children: "Picking up where you left off"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "When you close Claude Code and open it again later, you get a fresh conversation.\nIt doesn't remember what you were working on yesterday."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "But your previous conversations aren't gone.\nClaude Code saves them automatically.\nYou can go back to any previous session and continue from where you stopped."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "To resume your most recent conversation:"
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
                                children: "claude --continue"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This picks up right where you left off.\nYour full conversation history is restored: your messages, Claude Code's responses, all of it."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you have several past conversations and want to pick a specific one:"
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
                                children: "claude --resume"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This opens a list of your recent sessions.\nYou can scroll through them, see what each one was about, and select the one you want to continue."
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
                            " When you resume a session, Claude Code will ask you to re-approve permissions for file changes and commands. It doesn't assume you still want those permissions from a previous day."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "naming-your-sessions",
                children: "Naming your sessions"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "By default, Claude Code identifies sessions by when they started and what you first asked about.\nThat works fine when you have two or three sessions.\nIt gets confusing when you have twenty."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can give a session a name that makes it easy to find later:"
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
                                children: "/rename weekly-report"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Now instead of scanning a list of timestamps, you can jump straight to that session:"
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
                                children: "claude --resume weekly-report"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Name your sessions the way you'd name a folder — short, descriptive, and based on the task:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                            children: "sales-data-cleanup"
                        })
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                            children: "onboarding-doc"
                        })
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                            children: "quarterly-review"
                        })
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                            children: "marketing-assets"
                        })
                    }),
                    "\n"
                ]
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
                            " Think of named sessions like bookmarks. If you're doing a task you'll come back to over several days, name it. If it's a quick one-off, don't bother."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-one-task-per-session-rule",
                children: "The one-task-per-session rule"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Here's the single most important conversation management habit: ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "one task per session."
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Mixing unrelated tasks in the same conversation is the fastest way to get poor results.\nClaude Code's official documentation calls this the \"kitchen sink session.\"\nYou start analyzing data, then ask about renaming files, then go back to the data.\nBy that point Claude Code is juggling three different contexts and doing none of them well."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The fix is straightforward:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ol, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Start a task"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Work on it until it's done (or you've reached a good stopping point)"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/clear"
                            }),
                            " or close Claude Code"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Start the next task fresh"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "If you have a large task with multiple phases, you can use ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/compact"
                    }),
                    " between phases instead of ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    ".\nBut the principle holds: keep each conversation focused on one thing."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "checking-whats-in-your-conversation",
                children: "Checking what's in your conversation"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you're not sure how much space your conversation is using, you can check:"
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
                                children: "/context"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This gives you a visual snapshot of how full the conversation is.\nIt won't itemize every file and message, but it tells you whether you're near the limit."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "If Claude Code seems to be getting less accurate or missing instructions, check ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/context"
                    }),
                    " first.\nThe answer is often that the whiteboard is full and it's time to ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    " or ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/compact"
                    }),
                    "."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "quick-reference",
                children: "Quick reference"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here are the conversation management commands you'll use most:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Command"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "What it does"
                                })
                            ]
                        })
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/clear"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Wipes the conversation, starts fresh"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/compact"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Summarizes the conversation to free up space"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/compact [focus]"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Summarizes with specific instructions on what to keep"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/context"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Shows what's using space in your conversation"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "/rename [name]"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Names the current session for easy retrieval"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "claude --continue"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Resumes your most recent session"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "claude --resume"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Shows a list of past sessions to choose from"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                            children: "claude --resume [name]"
                                        })
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Resumes a specific named session"
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "whats-next",
                children: "What's next"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You know how to keep conversations focused and organize them over time.\nBut there's one piece missing: Claude Code forgets everything between sessions.\nNext, we'll solve that with CLAUDE.md, a file that gives Claude Code lasting memory about your project and how you like to work."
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/05-when-conversations-go-wrong.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "When Conversations Go Wrong",
    "description": "A worked example: cleaning up a customer contacts spreadsheet, catching mistakes, and steering Claude Code back on track.",
    "module": 2,
    "page": 5,
    "section": "2.5",
    "topic": "Worked example showing a realistic conversation that requires iteration, correction, and judgment"
};
let structuredData = {
    "contents": [
        {
            "heading": "a-real-conversation-start-to-finish",
            "content": "Giving instructions, reviewing output, iterating.\nWe've covered each piece separately.\nNow let's see how they fit together when you're actually doing something."
        },
        {
            "heading": "a-real-conversation-start-to-finish",
            "content": "This section walks through a complete scenario.\nYou'll see the initial prompt, what Claude Code does, where it stumbles, and how to steer it back.\nPay attention to the process more than the specifics.\nThe pattern here is one you'll repeat constantly."
        },
        {
            "heading": "the-scenario",
            "content": "You're an operations manager at a small company.\nYour team keeps a spreadsheet of customer contacts, about 300 rows, and it's a mess."
        },
        {
            "heading": "the-scenario",
            "content": "Duplicate entries.\nPhone numbers in five different formats.\nSome rows have city and state, others have a zip code but no city.\nSeveral contacts appear twice because one entry says \"Johnson & Associates\" and the other says \"Johnson and Associates.\""
        },
        {
            "heading": "the-scenario",
            "content": "You've been meaning to clean this up for months.\nYou'd normally spend a full afternoon doing it by hand, or ask someone on the data team to write a script."
        },
        {
            "heading": "the-scenario",
            "content": "Instead, you're going to ask Claude Code."
        },
        {
            "heading": "the-first-prompt",
            "content": "You open your terminal, navigate to the folder with your spreadsheet, and start Claude Code.\nHere's what you type:"
        },
        {
            "heading": "the-first-prompt",
            "content": "This is a solid prompt.\nIt describes the outcome, lists specific tasks, and tells Claude Code where to save the result."
        },
        {
            "heading": "what-claude-code-does",
            "content": "Claude Code reads the CSV, analyzes the data, and gets to work.\nWhen it finishes, it shows you a summary:"
        },
        {
            "heading": "what-claude-code-does",
            "content": "That looks great.\nTwenty-three duplicates found, phone numbers standardized, cities filled in.\nClean file saved."
        },
        {
            "heading": "what-claude-code-does",
            "content": "If you stopped here, you'd have a tidy-looking spreadsheet."
        },
        {
            "heading": "what-claude-code-does",
            "content": "But remember the lesson from the last two pages: always check."
        },
        {
            "heading": "spot-checking-the-result",
            "content": "You ask Claude Code to show you a few of the merged duplicates so you can verify:"
        },
        {
            "heading": "spot-checking-the-result",
            "content": "Claude Code shows you the comparisons.\nFour of them look right: \"Johnson & Associates\" merged with \"Johnson and Associates,\" \"Smith Corp\" merged with \"Smith Corp.\" (trailing period removed)."
        },
        {
            "heading": "spot-checking-the-result",
            "content": "But the fifth one catches your eye:"
        },
        {
            "heading": "spot-checking-the-result",
            "content": "Those aren't the same company.\nOne is in Portland, one is in Seattle.\nClaude Code saw \"Pacific\" and \"Design\" in both names and assumed they were duplicates."
        },
        {
            "heading": "catching-the-mistake",
            "content": "This is the trust-then-verify gap in action.\nThe output looked clean and confident.\nThe summary said \"23 likely duplicate pairs\" without flagging any uncertainty.\nBut one of those merges was wrong, and if you hadn't checked, you'd have lost a customer record."
        },
        {
            "heading": "catching-the-mistake",
            "content": "Here's what to do."
        },
        {
            "heading": "catching-the-mistake",
            "content": "First, don't panic.\nYour original file is untouched because you told Claude Code to save the result as a new file.\nNothing is lost."
        },
        {
            "heading": "catching-the-mistake",
            "content": "Second, don't ask Claude Code to \"fix the duplicates\" without saying more.\nThat's too vague, and it's the kind of correction that leads into the two-correction spiral we talked about."
        },
        {
            "heading": "catching-the-mistake",
            "content": "Instead, be specific about the problem and what you want done differently:"
        },
        {
            "heading": "the-corrected-result",
            "content": "Claude Code goes back through its work and finds two more bad merges where the companies were in different cities.\nIt unmerges all three and shows you the updated list."
        },
        {
            "heading": "the-corrected-result",
            "content": "The second one is worth a closer look.\nClaude Code had matched \"Mountain View Analytics\" with \"Mountain Analytics\" without noticing that \"Mountain View\" is also a city name in the second entry."
        },
        {
            "heading": "the-corrected-result",
            "content": "This tells you something about how Claude Code thinks: it's good at fuzzy matching, but it can be overconfident about what counts as a match.\nFor names that share common words like Pacific, Mountain, or Lake, it sometimes groups things that only share a geography-related word."
        },
        {
            "heading": "getting-smarter-about-it",
            "content": "Here's where the feedback gets really useful.\nInstead of fixing each bad merge one by one, you can give Claude Code a rule:"
        },
        {
            "heading": "getting-smarter-about-it",
            "content": "Claude Code reruns the duplicate detection with the new constraint.\nThis time it finds 19 duplicates instead of 23.\nThose four extra \"duplicates\" from the first pass were all false matches, different companies that happened to share a word."
        },
        {
            "heading": "getting-smarter-about-it",
            "content": "This is iteration at its best.\nYou didn't patch individual mistakes.\nYou found the underlying problem (the matching was too aggressive across locations) and gave Claude Code a rule to prevent it everywhere."
        },
        {
            "heading": "the-zip-code-question",
            "content": "Now you check the city fill-ins.\nYou ask Claude Code to show you a few:"
        },
        {
            "heading": "the-zip-code-question",
            "content": "Most look right.\nBut you notice that Claude Code filled in \"New York\" for a zip code that actually covers parts of both New York and New Jersey.\nZip codes near state borders can be ambiguous."
        },
        {
            "heading": "the-zip-code-question",
            "content": "Rather than having Claude Code guess, you change the approach:"
        },
        {
            "heading": "the-zip-code-question",
            "content": "This is a smarter strategy.\nInstead of asking Claude Code to be right about everything, you're asking it to be honest about what it doesn't know."
        },
        {
            "heading": "the-zip-code-question",
            "content": "Claude Code reruns and marks 12 entries for review.\nThe 45 it filled in originally splits into 33 confident fills and 12 uncertain ones."
        },
        {
            "heading": "the-zip-code-question",
            "content": "You can review those 12 by hand in about five minutes.\nThat's a lot faster than reviewing all 300 rows, or worse, trusting 45 fill-ins that included some wrong answers."
        },
        {
            "heading": "what-this-walkthrough-teaches",
            "content": "This scenario shows the full loop: ask, review, catch a problem, give specific feedback, improve the approach."
        },
        {
            "heading": "what-this-walkthrough-teaches",
            "content": "Here's what matters most."
        },
        {
            "heading": "what-this-walkthrough-teaches",
            "content": "Check a sample, not the summary.\nClaude Code's summary said \"23 duplicates merged\" and that sounded great.\nIt was only by looking at specific examples that you caught the bad merge.\nAlways ask to see a few real results before accepting the whole batch."
        },
        {
            "heading": "what-this-walkthrough-teaches",
            "content": "Name the problem, then fix the rule.\n\"Some of those merges were wrong\" doesn't help much.\n\"Don't merge entries in different cities\" does.\nThe more specifically you describe why something is wrong, the better Claude Code can prevent it next time."
        },
        {
            "heading": "what-this-walkthrough-teaches",
            "content": "Let Claude Code be uncertain.\nAsking it to flag entries it's unsure about, instead of guessing, is one of the most useful techniques you'll pick up.\nYou're not asking for perfection.\nYou're asking it to tell you where it needs your judgment."
        },
        {
            "heading": "what-this-walkthrough-teaches",
            "content": "Keep your original files safe.\nIn this scenario, you told Claude Code to save to a new file, which meant the original data was never at risk.\nFor data tasks, always specify a new filename rather than overwriting the original."
        },
        {
            "heading": "when-to-start-over-vs-keep-going",
            "content": "This scenario worked because the corrections were specific and the overall approach was sound.\nBut sometimes a conversation goes further off track. Claude Code misunderstands the entire task, or you realize after several rounds that you described the wrong thing."
        },
        {
            "heading": "when-to-start-over-vs-keep-going",
            "content": "Here's the rule of thumb from the previous page: if you've corrected the same type of mistake more than twice, start a new conversation with a better prompt.\nIn this scenario, we needed one major correction (the dedup rule) and one approach change (flagging uncertain cities).\nThat's healthy iteration."
        },
        {
            "heading": "when-to-start-over-vs-keep-going",
            "content": "If Claude Code kept merging wrong entries even after the rule, or kept guessing at cities despite being told to flag them, that's a sign to /clear and rewrite your original prompt with those constraints built in from the start."
        },
        {
            "heading": "whats-next",
            "content": "You've seen a full conversation, good parts and messy parts included.\nThis is what real work with Claude Code looks like.\nNot perfect output on the first try.\nReviewing, catching issues, giving feedback that makes each round better."
        },
        {
            "heading": "whats-next",
            "content": "Next, we'll look at managing conversations over time: when to start fresh, when to keep going, and how to organize your sessions."
        }
    ],
    "headings": [
        {
            "id": "a-real-conversation-start-to-finish",
            "content": "A real conversation, start to finish"
        },
        {
            "id": "the-scenario",
            "content": "The scenario"
        },
        {
            "id": "the-first-prompt",
            "content": "The first prompt"
        },
        {
            "id": "what-claude-code-does",
            "content": "What Claude Code does"
        },
        {
            "id": "spot-checking-the-result",
            "content": "Spot-checking the result"
        },
        {
            "id": "catching-the-mistake",
            "content": "Catching the mistake"
        },
        {
            "id": "the-corrected-result",
            "content": "The corrected result"
        },
        {
            "id": "getting-smarter-about-it",
            "content": "Getting smarter about it"
        },
        {
            "id": "the-zip-code-question",
            "content": "The zip code question"
        },
        {
            "id": "what-this-walkthrough-teaches",
            "content": "What this walkthrough teaches"
        },
        {
            "id": "when-to-start-over-vs-keep-going",
            "content": "When to start over vs. keep going"
        },
        {
            "id": "whats-next",
            "content": "What's next"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#a-real-conversation-start-to-finish",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "A real conversation, start to finish"
        })
    },
    {
        depth: 2,
        url: "#the-scenario",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The scenario"
        })
    },
    {
        depth: 2,
        url: "#the-first-prompt",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The first prompt"
        })
    },
    {
        depth: 2,
        url: "#what-claude-code-does",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What Claude Code does"
        })
    },
    {
        depth: 2,
        url: "#spot-checking-the-result",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Spot-checking the result"
        })
    },
    {
        depth: 2,
        url: "#catching-the-mistake",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Catching the mistake"
        })
    },
    {
        depth: 2,
        url: "#the-corrected-result",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The corrected result"
        })
    },
    {
        depth: 2,
        url: "#getting-smarter-about-it",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Getting smarter about it"
        })
    },
    {
        depth: 2,
        url: "#the-zip-code-question",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The zip code question"
        })
    },
    {
        depth: 2,
        url: "#what-this-walkthrough-teaches",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What this walkthrough teaches"
        })
    },
    {
        depth: 2,
        url: "#when-to-start-over-vs-keep-going",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "When to start over vs. keep going"
        })
    },
    {
        depth: 2,
        url: "#whats-next",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What's next"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        code: "code",
        em: "em",
        h2: "h2",
        p: "p",
        pre: "pre",
        span: "span",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "a-real-conversation-start-to-finish",
                children: "A real conversation, start to finish"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Giving instructions, reviewing output, iterating.\nWe've covered each piece separately.\nNow let's see how they fit together when you're actually doing something."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This section walks through a complete scenario.\nYou'll see the initial prompt, what Claude Code does, where it stumbles, and how to steer it back.\nPay attention to the process more than the specifics.\nThe pattern here is one you'll repeat constantly."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-scenario",
                children: "The scenario"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You're an operations manager at a small company.\nYour team keeps a spreadsheet of customer contacts, about 300 rows, and it's a mess."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Duplicate entries.\nPhone numbers in five different formats.\nSome rows have city and state, others have a zip code but no city.\nSeveral contacts appear twice because one entry says \"Johnson & Associates\" and the other says \"Johnson and Associates.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You've been meaning to clean this up for months.\nYou'd normally spend a full afternoon doing it by hand, or ask someone on the data team to write a script."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Instead, you're going to ask Claude Code."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-first-prompt",
                children: "The first prompt"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You open your terminal, navigate to the folder with your spreadsheet, and start Claude Code.\nHere's what you type:"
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
                                    children: "I have a CSV file called customer_contacts.csv in this folder. It's messy. Can you:"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "1. Find and merge duplicate entries (some companies appear twice with slightly different names)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "2. Standardize all phone numbers to (555) 123-4567 format"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "3. Fill in missing city names based on the zip code"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "4. Give me a clean version saved as customer_contacts_clean.csv"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is a solid prompt.\nIt describes the outcome, lists specific tasks, and tells Claude Code where to save the result."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-claude-code-does",
                children: "What Claude Code does"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code reads the CSV, analyzes the data, and gets to work.\nWhen it finishes, it shows you a summary:"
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
                                    children: "Found 312 rows in customer_contacts.csv."
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- Identified 23 likely duplicate pairs based on company name similarity"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- Merged duplicates, keeping the most complete entry from each pair"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- Standardized 287 phone numbers to (555) 123-4567 format"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- Filled in 45 missing city names from zip codes"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- Saved cleaned file as customer_contacts_clean.csv (289 rows)"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That looks great.\nTwenty-three duplicates found, phone numbers standardized, cities filled in.\nClean file saved."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you stopped here, you'd have a tidy-looking spreadsheet."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "But remember the lesson from the last two pages: always check."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "spot-checking-the-result",
                children: "Spot-checking the result"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You ask Claude Code to show you a few of the merged duplicates so you can verify:"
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
                                children: "Show me 5 of the duplicate pairs you merged, with the original entries and what you kept."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code shows you the comparisons.\nFour of them look right: \"Johnson & Associates\" merged with \"Johnson and Associates,\" \"Smith Corp\" merged with \"Smith Corp.\" (trailing period removed)."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "But the fifth one catches your eye:"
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
                                    children: "Merged: \"Pacific Northwest Design\" + \"Pacific Design Group\""
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Kept: Pacific Northwest Design, Portland OR"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Removed: Pacific Design Group, Seattle WA"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Those aren't the same company.\nOne is in Portland, one is in Seattle.\nClaude Code saw \"Pacific\" and \"Design\" in both names and assumed they were duplicates."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "catching-the-mistake",
                children: "Catching the mistake"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is the trust-then-verify gap in action.\nThe output looked clean and confident.\nThe summary said \"23 likely duplicate pairs\" without flagging any uncertainty.\nBut one of those merges was wrong, and if you hadn't checked, you'd have lost a customer record."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's what to do."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "First, don't panic.\nYour original file is untouched because you told Claude Code to save the result as a new file.\nNothing is lost."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Second, don't ask Claude Code to \"fix the duplicates\" without saying more.\nThat's too vague, and it's the kind of correction that leads into the two-correction spiral we talked about."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Instead, be specific about the problem and what you want done differently:"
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
                                    children: "You merged \"Pacific Northwest Design\" and \"Pacific Design Group\" but those are different companies. Can you:"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "1. Unmerge those two and keep both entries in the clean file"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "2. Show me any other merges where the companies are in different cities — those are probably wrong too"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-corrected-result",
                children: "The corrected result"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code goes back through its work and finds two more bad merges where the companies were in different cities.\nIt unmerges all three and shows you the updated list."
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
                                    children: "Unmerged 3 entries where companies were in different cities:"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- Pacific Northwest Design (Portland OR) / Pacific Design Group (Seattle WA)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- Mountain View Analytics (Denver CO) / Mountain Analytics (Mountain View CA)"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "- Lakeside Marketing (Chicago IL) / Lake Marketing Group (Lake Oswego OR)"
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
                                    children: "Updated customer_contacts_clean.csv now has 292 rows."
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The second one is worth a closer look.\nClaude Code had matched \"Mountain View Analytics\" with \"Mountain Analytics\" without noticing that \"Mountain View\" is also a city name in the second entry."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This tells you something about how Claude Code thinks: it's good at fuzzy matching, but it can be overconfident about what counts as a match.\nFor names that share common words like Pacific, Mountain, or Lake, it sometimes groups things that only share a geography-related word."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "getting-smarter-about-it",
                children: "Getting smarter about it"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's where the feedback gets really useful.\nInstead of fixing each bad merge one by one, you can give Claude Code a rule:"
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
                                children: "Good catch on those. New rule for the duplicate detection: never merge two entries if they're in different cities or different states. Can you rerun the full dedup with that rule?"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code reruns the duplicate detection with the new constraint.\nThis time it finds 19 duplicates instead of 23.\nThose four extra \"duplicates\" from the first pass were all false matches, different companies that happened to share a word."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is iteration at its best.\nYou didn't patch individual mistakes.\nYou found the underlying problem (the matching was too aggressive across locations) and gave Claude Code a rule to prevent it everywhere."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-zip-code-question",
                children: "The zip code question"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Now you check the city fill-ins.\nYou ask Claude Code to show you a few:"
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
                                children: "Show me 5 of the rows where you filled in the city from the zip code."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Most look right.\nBut you notice that Claude Code filled in \"New York\" for a zip code that actually covers parts of both New York and New Jersey.\nZip codes near state borders can be ambiguous."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Rather than having Claude Code guess, you change the approach:"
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
                                children: "Actually, for any zip code where you're not 100% certain of the city, don't fill it in. Instead, add a column called \"needs_review\" and put \"yes\" for any row where the city is still missing or uncertain."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "This is a smarter strategy.\nInstead of asking Claude Code to be right about everything, you're asking it to be ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "honest"
                    }),
                    " about what it doesn't know."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code reruns and marks 12 entries for review.\nThe 45 it filled in originally splits into 33 confident fills and 12 uncertain ones."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can review those 12 by hand in about five minutes.\nThat's a lot faster than reviewing all 300 rows, or worse, trusting 45 fill-ins that included some wrong answers."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-this-walkthrough-teaches",
                children: "What this walkthrough teaches"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This scenario shows the full loop: ask, review, catch a problem, give specific feedback, improve the approach."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's what matters most."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Check a sample, not the summary.\nClaude Code's summary said \"23 duplicates merged\" and that sounded great.\nIt was only by looking at specific examples that you caught the bad merge.\nAlways ask to see a few real results before accepting the whole batch."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Name the problem, then fix the rule.\n\"Some of those merges were wrong\" doesn't help much.\n\"Don't merge entries in different cities\" does.\nThe more specifically you describe ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "why"
                    }),
                    " something is wrong, the better Claude Code can prevent it next time."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Let Claude Code be uncertain.\nAsking it to flag entries it's unsure about, instead of guessing, is one of the most useful techniques you'll pick up.\nYou're not asking for perfection.\nYou're asking it to tell you where it needs your judgment."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Keep your original files safe.\nIn this scenario, you told Claude Code to save to a new file, which meant the original data was never at risk.\nFor data tasks, always specify a new filename rather than overwriting the original."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "when-to-start-over-vs-keep-going",
                children: "When to start over vs. keep going"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This scenario worked because the corrections were specific and the overall approach was sound.\nBut sometimes a conversation goes further off track. Claude Code misunderstands the entire task, or you realize after several rounds that you described the wrong thing."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's the rule of thumb from the previous page: if you've corrected the same type of mistake more than twice, start a new conversation with a better prompt.\nIn this scenario, we needed one major correction (the dedup rule) and one approach change (flagging uncertain cities).\nThat's healthy iteration."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "If Claude Code kept merging wrong entries even after the rule, or kept guessing at cities despite being told to flag them, that's a sign to ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    " and rewrite your original prompt with those constraints built in from the start."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "whats-next",
                children: "What's next"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You've seen a full conversation, good parts and messy parts included.\nThis is what real work with Claude Code looks like.\nNot perfect output on the first try.\nReviewing, catching issues, giving feedback that makes each round better."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Next, we'll look at managing conversations over time: when to start fresh, when to keep going, and how to organize your sessions."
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/04-asking-for-changes.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "Asking for Changes and Iterating",
    "description": "How to refine Claude Code's results when they're close but not quite right, without starting over from scratch.",
    "module": 2,
    "page": 4,
    "section": "2.4",
    "topic": "Iterating on results, giving specific feedback, building on previous work, the two-correction rule"
};
let structuredData = {
    "contents": [
        {
            "heading": "close-but-not-quite-right",
            "content": "Most of the time, Claude Code won't nail it on the first try."
        },
        {
            "heading": "close-but-not-quite-right",
            "content": "That's normal, not a failure.\nYou describe what you want, Claude Code gives you something, and you refine it together.\nThe result usually gets better with each round."
        },
        {
            "heading": "close-but-not-quite-right",
            "content": "Your instinct might be to start over.\nDon't.\nClaude Code remembers everything you've said in the current conversation.\nEach new message builds on what came before.\nThat means you can say \"change the dates to month-day-year format\" without re-explaining the whole task."
        },
        {
            "heading": "close-but-not-quite-right",
            "content": "This back-and-forth is called iteration.\nIt's the same thing you'd do with a colleague: \"This looks great, but can you move the totals to the top?\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "The biggest mistake when iterating is being too vague about what needs to change."
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "Vague feedback"
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "Specific feedback"
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "\"That's wrong\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "\"The dates should be in January 15, 2026 format, not 2026-01-15\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "\"Fix the table\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "\"The revenue column should show dollar signs and two decimal places\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "\"This isn't what I wanted\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "\"I wanted only Q4 data, but this includes the full year\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "\"Try again\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "\"Keep the chart, but use blue for revenue and green for expenses\""
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "Specific feedback tells Claude Code exactly what to change and exactly what to keep."
        },
        {
            "heading": "be-specific-about-whats-wrong",
            "content": "The colleague test from the previous section applies here too.\nIf you told a colleague \"that's wrong,\" they'd ask \"what's wrong with it?\"\nSave both of you the extra step."
        },
        {
            "heading": "three-types-of-iteration",
            "content": "Not every adjustment is the same.\nHere are the three most common kinds, with examples of what to say."
        },
        {
            "heading": "small-fixes",
            "content": "The result is mostly right but has specific things to correct."
        },
        {
            "heading": "small-fixes",
            "content": "\"Change the title from 'Q4 Report' to 'Q4 2026 Revenue Summary'\""
        },
        {
            "heading": "small-fixes",
            "content": "\"The phone numbers should all have dashes, not dots\""
        },
        {
            "heading": "small-fixes",
            "content": "\"Remove the last two rows, those are test entries, not real data\""
        },
        {
            "heading": "small-fixes",
            "content": "These are the fastest rounds.\nOne clear instruction, one quick change."
        },
        {
            "heading": "direction-changes",
            "content": "The approach is wrong, but the work so far is still useful."
        },
        {
            "heading": "direction-changes",
            "content": "\"Actually, instead of a table, make this a bulleted list grouped by region\""
        },
        {
            "heading": "direction-changes",
            "content": "\"Keep all the data, but sort by date instead of by customer name\""
        },
        {
            "heading": "direction-changes",
            "content": "\"I like the analysis, but present it as a one-page summary instead of a detailed breakdown\""
        },
        {
            "heading": "direction-changes",
            "content": "These take a bit more work from Claude Code, but because it already has the data and context from the conversation, it doesn't need to start from scratch."
        },
        {
            "heading": "pushing-back",
            "content": "Sometimes Claude Code changes something you wanted to keep, or makes a decision you disagree with.\nPush back directly."
        },
        {
            "heading": "pushing-back",
            "content": "\"Actually, keep the original column names. Don't rename them\""
        },
        {
            "heading": "pushing-back",
            "content": "\"I want the raw numbers, not rounded to the nearest thousand\""
        },
        {
            "heading": "pushing-back",
            "content": "\"Don't add that extra section. Stick to what I asked for\""
        },
        {
            "heading": "pushing-back",
            "content": "Claude Code doesn't have feelings to hurt.\nBe direct about what you want, and it will adjust."
        },
        {
            "heading": "building-on-previous-work",
            "content": "Iteration gets really useful when you stack changes across multiple rounds."
        },
        {
            "heading": "building-on-previous-work",
            "content": "In your first message, you might ask Claude Code to clean up a spreadsheet.\nIn your second, you ask it to add a summary row.\nIn your third, you ask for a chart based on the cleaned data."
        },
        {
            "heading": "building-on-previous-work",
            "content": "Each request builds on the last.\nClaude Code knows what it already did, so you don't need to repeat yourself."
        },
        {
            "heading": "building-on-previous-work",
            "content": "Here's what this looks like in practice:"
        },
        {
            "heading": "building-on-previous-work",
            "content": "Round 1: \"Clean up the customer data in contacts.csv. Fix the phone number formatting and remove any duplicate entries.\""
        },
        {
            "heading": "building-on-previous-work",
            "content": "Round 2: \"Now add a column called 'Region' based on the area code of each phone number.\""
        },
        {
            "heading": "building-on-previous-work",
            "content": "Round 3: \"Create a summary showing how many customers are in each region.\""
        },
        {
            "heading": "building-on-previous-work",
            "content": "By round three, Claude Code has already cleaned the data, deduplicated it, and added the region column.\nYou're building on a foundation, not starting from zero."
        },
        {
            "heading": "building-on-previous-work",
            "content": "Tip: If you're planning several steps, mention them upfront: \"I want to clean this data, then add a region column, then get a summary. Let's start with the cleanup.\" This helps Claude Code make better choices in the early rounds because it knows where you're headed."
        },
        {
            "heading": "the-two-correction-rule",
            "content": "If you've corrected Claude Code on the same issue twice and it still isn't getting it right, stop iterating."
        },
        {
            "heading": "the-two-correction-rule",
            "content": "Start a new conversation instead."
        },
        {
            "heading": "the-two-correction-rule",
            "content": "This might feel counterintuitive.\nYou've spent time building up context, so why throw it away?"
        },
        {
            "heading": "the-two-correction-rule",
            "content": "Because after several rounds of correction, the conversation has accumulated mixed signals.\nClaude Code is trying to reconcile your original instructions, its first attempt, your corrections, its second attempt, and yet more corrections.\nAll that back-and-forth can make things worse, not better."
        },
        {
            "heading": "the-two-correction-rule",
            "content": "A fresh start with one clear prompt, written with the benefit of everything you learned from the failed attempts, almost always produces better results than a sixth round of \"no, not like that.\""
        },
        {
            "heading": "the-two-correction-rule",
            "content": "Think of it like giving directions.\nIf someone has taken two wrong turns following your instructions, it's faster to say \"go back to the start and take Main Street\" than to keep saying \"no, turn around, go left, no your other left.\""
        },
        {
            "heading": "the-two-correction-rule",
            "content": "Here's how to do it:"
        },
        {
            "heading": "the-two-correction-rule",
            "content": "Note what went wrong so you can be more specific this time"
        },
        {
            "heading": "the-two-correction-rule",
            "content": "Type /clear to reset the conversation"
        },
        {
            "heading": "the-two-correction-rule",
            "content": "Write a new, more detailed instruction that addresses the issues upfront"
        },
        {
            "heading": "the-two-correction-rule",
            "content": "Your CLAUDE.md file (covered later in this module) is still loaded after a /clear, so any preferences you've saved there carry over automatically."
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "There's no magic number, but here's a rough guide:"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "Rounds"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "What's happening"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "1"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "Perfect first try. Enjoy it, this won't happen every time"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "2-3"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "Normal iteration. Small adjustments, getting closer"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "4-5"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "Getting long. Consider whether a /clear and fresh start would be faster"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "6+"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "Diminishing returns. The conversation is probably working against you"
        },
        {
            "heading": "how-many-rounds-is-normal",
            "content": "Most tasks settle in two to three rounds.\nIf you find yourself going beyond five, that's a strong signal to start fresh."
        },
        {
            "heading": "interrupting-claude-code-mid-response",
            "content": "Sometimes you can tell right away that Claude Code is heading in the wrong direction.\nYou don't have to wait for it to finish."
        },
        {
            "heading": "interrupting-claude-code-mid-response",
            "content": "Press Escape once to interrupt it.\nClaude Code stops what it's doing, and you can type a correction immediately."
        },
        {
            "heading": "interrupting-claude-code-mid-response",
            "content": "This saves time.\nIf you asked for a bar chart and Claude Code is building a pie chart, there's no point waiting for a finished pie chart before saying \"I wanted bars.\""
        },
        {
            "heading": "when-good-enough-is-good-enough",
            "content": "Not every result needs to be perfect."
        },
        {
            "heading": "when-good-enough-is-good-enough",
            "content": "If Claude Code gives you a report that's 90% what you need and you'll spend another 20 minutes iterating on the last 10%, ask yourself: is the remaining gap worth the time?"
        },
        {
            "heading": "when-good-enough-is-good-enough",
            "content": "For a quick internal analysis, \"good enough\" might be exactly right.\nFor a report going to your CEO, another round of polish is probably worth it."
        },
        {
            "heading": "when-good-enough-is-good-enough",
            "content": "The judgment is yours.\nClaude Code will keep iterating as long as you ask it to.\nKnowing when to stop is part of the skill."
        },
        {
            "heading": "whats-next",
            "content": "You know how to give instructions, review results, and iterate when things aren't perfect."
        },
        {
            "heading": "whats-next",
            "content": "But sometimes a conversation goes genuinely off the rails.\nClaude Code misunderstands your intent, makes changes you didn't expect, or heads in a direction that no amount of correction can fix.\nNext, we'll walk through a real scenario where that happens, and how to handle it."
        }
    ],
    "headings": [
        {
            "id": "close-but-not-quite-right",
            "content": "Close but not quite right"
        },
        {
            "id": "be-specific-about-whats-wrong",
            "content": "Be specific about what's wrong"
        },
        {
            "id": "three-types-of-iteration",
            "content": "Three types of iteration"
        },
        {
            "id": "small-fixes",
            "content": "Small fixes"
        },
        {
            "id": "direction-changes",
            "content": "Direction changes"
        },
        {
            "id": "pushing-back",
            "content": "Pushing back"
        },
        {
            "id": "building-on-previous-work",
            "content": "Building on previous work"
        },
        {
            "id": "the-two-correction-rule",
            "content": "The two-correction rule"
        },
        {
            "id": "how-many-rounds-is-normal",
            "content": "How many rounds is normal?"
        },
        {
            "id": "interrupting-claude-code-mid-response",
            "content": "Interrupting Claude Code mid-response"
        },
        {
            "id": "when-good-enough-is-good-enough",
            "content": "When \"good enough\" is good enough"
        },
        {
            "id": "whats-next",
            "content": "What's next"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#close-but-not-quite-right",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Close but not quite right"
        })
    },
    {
        depth: 2,
        url: "#be-specific-about-whats-wrong",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Be specific about what's wrong"
        })
    },
    {
        depth: 2,
        url: "#three-types-of-iteration",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Three types of iteration"
        })
    },
    {
        depth: 3,
        url: "#small-fixes",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Small fixes"
        })
    },
    {
        depth: 3,
        url: "#direction-changes",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Direction changes"
        })
    },
    {
        depth: 3,
        url: "#pushing-back",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Pushing back"
        })
    },
    {
        depth: 2,
        url: "#building-on-previous-work",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Building on previous work"
        })
    },
    {
        depth: 2,
        url: "#the-two-correction-rule",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The two-correction rule"
        })
    },
    {
        depth: 2,
        url: "#how-many-rounds-is-normal",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "How many rounds is normal?"
        })
    },
    {
        depth: 2,
        url: "#interrupting-claude-code-mid-response",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Interrupting Claude Code mid-response"
        })
    },
    {
        depth: 2,
        url: "#when-good-enough-is-good-enough",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "When \"good enough\" is good enough"
        })
    },
    {
        depth: 2,
        url: "#whats-next",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What's next"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        blockquote: "blockquote",
        code: "code",
        h2: "h2",
        h3: "h3",
        li: "li",
        ol: "ol",
        p: "p",
        strong: "strong",
        table: "table",
        tbody: "tbody",
        td: "td",
        th: "th",
        thead: "thead",
        tr: "tr",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "close-but-not-quite-right",
                children: "Close but not quite right"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Most of the time, Claude Code won't nail it on the first try."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That's normal, not a failure.\nYou describe what you want, Claude Code gives you something, and you refine it together.\nThe result usually gets better with each round."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Your instinct might be to start over.\nDon't.\nClaude Code remembers everything you've said in the current conversation.\nEach new message builds on what came before.\nThat means you can say \"change the dates to month-day-year format\" without re-explaining the whole task."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "This back-and-forth is called ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "iteration"
                    }),
                    ".\nIt's the same thing you'd do with a colleague: \"This looks great, but can you move the totals to the top?\""
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "be-specific-about-whats-wrong",
                children: "Be specific about what's wrong"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The biggest mistake when iterating is being too vague about what needs to change."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Vague feedback"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Specific feedback"
                                })
                            ]
                        })
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"That's wrong\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"The dates should be in January 15, 2026 format, not 2026-01-15\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Fix the table\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"The revenue column should show dollar signs and two decimal places\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"This isn't what I wanted\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"I wanted only Q4 data, but this includes the full year\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Try again\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Keep the chart, but use blue for revenue and green for expenses\""
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Specific feedback tells Claude Code exactly what to change and exactly what to keep."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The colleague test from the previous section applies here too.\nIf you told a colleague \"that's wrong,\" they'd ask \"what's wrong with it?\"\nSave both of you the extra step."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "three-types-of-iteration",
                children: "Three types of iteration"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Not every adjustment is the same.\nHere are the three most common kinds, with examples of what to say."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "small-fixes",
                children: "Small fixes"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The result is mostly right but has specific things to correct."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Change the title from 'Q4 Report' to 'Q4 2026 Revenue Summary'\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"The phone numbers should all have dashes, not dots\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Remove the last two rows, those are test entries, not real data\""
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "These are the fastest rounds.\nOne clear instruction, one quick change."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "direction-changes",
                children: "Direction changes"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The approach is wrong, but the work so far is still useful."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Actually, instead of a table, make this a bulleted list grouped by region\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Keep all the data, but sort by date instead of by customer name\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"I like the analysis, but present it as a one-page summary instead of a detailed breakdown\""
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "These take a bit more work from Claude Code, but because it already has the data and context from the conversation, it doesn't need to start from scratch."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "pushing-back",
                children: "Pushing back"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Sometimes Claude Code changes something you wanted to keep, or makes a decision you disagree with.\nPush back directly."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Actually, keep the original column names. Don't rename them\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"I want the raw numbers, not rounded to the nearest thousand\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Don't add that extra section. Stick to what I asked for\""
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code doesn't have feelings to hurt.\nBe direct about what you want, and it will adjust."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "building-on-previous-work",
                children: "Building on previous work"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Iteration gets really useful when you stack changes across multiple rounds."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "In your first message, you might ask Claude Code to clean up a spreadsheet.\nIn your second, you ask it to add a summary row.\nIn your third, you ask for a chart based on the cleaned data."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Each request builds on the last.\nClaude Code knows what it already did, so you don't need to repeat yourself."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's what this looks like in practice:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Round 1:"
                    }),
                    " \"Clean up the customer data in contacts.csv. Fix the phone number formatting and remove any duplicate entries.\""
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Round 2:"
                    }),
                    " \"Now add a column called 'Region' based on the area code of each phone number.\""
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Round 3:"
                    }),
                    " \"Create a summary showing how many customers are in each region.\""
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "By round three, Claude Code has already cleaned the data, deduplicated it, and added the region column.\nYou're building on a foundation, not starting from zero."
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
                            " If you're planning several steps, mention them upfront: \"I want to clean this data, then add a region column, then get a summary. Let's start with the cleanup.\" This helps Claude Code make better choices in the early rounds because it knows where you're headed."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-two-correction-rule",
                children: "The two-correction rule"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you've corrected Claude Code on the same issue twice and it still isn't getting it right, stop iterating."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Start a new conversation instead."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This might feel counterintuitive.\nYou've spent time building up context, so why throw it away?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Because after several rounds of correction, the conversation has accumulated mixed signals.\nClaude Code is trying to reconcile your original instructions, its first attempt, your corrections, its second attempt, and yet more corrections.\nAll that back-and-forth can make things worse, not better."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "A fresh start with one clear prompt, written with the benefit of everything you learned from the failed attempts, almost always produces better results than a sixth round of \"no, not like that.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Think of it like giving directions.\nIf someone has taken two wrong turns following your instructions, it's faster to say \"go back to the start and take Main Street\" than to keep saying \"no, turn around, go left, no your other left.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's how to do it:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ol, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Note what went wrong so you can be more specific this time"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            "Type ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "/clear"
                            }),
                            " to reset the conversation"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Write a new, more detailed instruction that addresses the issues upfront"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Your CLAUDE.md file (covered later in this module) is still loaded after a ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/clear"
                    }),
                    ", so any preferences you've saved there carry over automatically."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "how-many-rounds-is-normal",
                children: "How many rounds is normal?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "There's no magic number, but here's a rough guide:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Rounds"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "What's happening"
                                })
                            ]
                        })
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "1"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Perfect first try. Enjoy it, this won't happen every time"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "2-3"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Normal iteration. Small adjustments, getting closer"
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "4-5"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.td, {
                                        children: [
                                            "Getting long. Consider whether a ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                                children: "/clear"
                                            }),
                                            " and fresh start would be faster"
                                        ]
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "6+"
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "Diminishing returns. The conversation is probably working against you"
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Most tasks settle in two to three rounds.\nIf you find yourself going beyond five, that's a strong signal to start fresh."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "interrupting-claude-code-mid-response",
                children: "Interrupting Claude Code mid-response"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Sometimes you can tell right away that Claude Code is heading in the wrong direction.\nYou don't have to wait for it to finish."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Press ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Escape"
                    }),
                    " once to interrupt it.\nClaude Code stops what it's doing, and you can type a correction immediately."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This saves time.\nIf you asked for a bar chart and Claude Code is building a pie chart, there's no point waiting for a finished pie chart before saying \"I wanted bars.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "when-good-enough-is-good-enough",
                children: "When \"good enough\" is good enough"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Not every result needs to be perfect."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If Claude Code gives you a report that's 90% what you need and you'll spend another 20 minutes iterating on the last 10%, ask yourself: is the remaining gap worth the time?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "For a quick internal analysis, \"good enough\" might be exactly right.\nFor a report going to your CEO, another round of polish is probably worth it."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The judgment is yours.\nClaude Code will keep iterating as long as you ask it to.\nKnowing when to stop is part of the skill."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "whats-next",
                children: "What's next"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You know how to give instructions, review results, and iterate when things aren't perfect."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "But sometimes a conversation goes genuinely off the rails.\nClaude Code misunderstands your intent, makes changes you didn't expect, or heads in a direction that no amount of correction can fix.\nNext, we'll walk through a real scenario where that happens, and how to handle it."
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/03-reviewing-what-claude-code-did.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "Reviewing What Claude Code Did",
    "description": "How to read Claude Code's output, check its work, and build the habit of verifying results before you trust them.",
    "module": 2,
    "page": 3,
    "section": "2.3",
    "topic": "Reading Claude Code's output, understanding diffs and summaries, the trust-then-verify gap, practical checking habits"
};
let structuredData = {
    "contents": [
        {
            "heading": "good-instructions-are-half-the-job",
            "content": "You've learned how to give clear, specific instructions.\nThat's the first half of working with Claude Code.\nThe second half is checking what comes back."
        },
        {
            "heading": "good-instructions-are-half-the-job",
            "content": "Claude Code is good at producing results that look right.\nClean formatting. Confident language. Well-organized output.\nBut looking right and being right are not the same thing."
        },
        {
            "heading": "good-instructions-are-half-the-job",
            "content": "Get into the habit of reviewing what Claude Code gives you before you act on it.\nNot because the tool is unreliable, but because even your best colleague deserves a second pair of eyes."
        },
        {
            "heading": "how-claude-code-shows-its-work",
            "content": "When Claude Code finishes a task, it doesn't just say \"done.\"\nIt shows you what happened.\nWhat you see depends on what you asked it to do."
        },
        {
            "heading": "how-claude-code-shows-its-work",
            "content": "When it answers a question, you get a plain text response.\nAsk \"how many rows are in this spreadsheet?\" and you get a number with a brief explanation.\nAsk \"what are the top five customers by revenue?\" and you get a table or list."
        },
        {
            "heading": "how-claude-code-shows-its-work",
            "content": "When it changes a file, you see a summary of what changed.\nClaude Code shows which files it touched, what it added, and what it removed.\nFor text files, it highlights the specific lines that are different — green for new content, red for removed content.\nThese are called diffs, and they're how you can see exactly what changed without reading the entire file."
        },
        {
            "heading": "how-claude-code-shows-its-work",
            "content": "You don't need to understand every line of a diff.\nFocus on the parts you care about: did the right file change?\nDo the new values look correct?\nWas anything removed that shouldn't have been?"
        },
        {
            "heading": "how-claude-code-shows-its-work",
            "content": "When it runs a command, you see the command itself and its output.\nIf Claude Code converted a batch of files, you'll see which files were processed and whether any errors came up.\nIf it analyzed data, you'll see the results printed out."
        },
        {
            "heading": "how-claude-code-shows-its-work",
            "content": "When it creates something new, like a report or a web page, it tells you the file name and where it saved it.\nYou can then open that file to check the result directly."
        },
        {
            "heading": "how-claude-code-shows-its-work",
            "content": "Tip: You don't need to understand the technical details. Focus on the result: is it what you asked for? Does it make sense?"
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "AI output looks polished.\nWell-formatted, confidently stated, reads like it was written by someone who knows what they're doing.\nLanguage models are built to produce fluent, authoritative-sounding text."
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "Fluent doesn't always mean accurate."
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "AI tools can produce results that \"appear plausible but contain fabricated or inaccurate information,\" to use the academic phrasing.\nPeople — even experienced ones — tend to trust results that sound confident, without checking whether they're actually correct.\nThere's something about clean formatting and a declarative tone that switches off the critical-thinking reflex."
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "In practice, this shows up as:"
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "Numbers that are close but not exact. Claude Code might report \"427 rows\" when the actual count is 431. The number looks reasonable, so you don't question it."
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "Summaries that quietly drop something. A summary of a report might read well but leave out the one paragraph that changes the conclusion."
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "Misread data. Claude Code might treat a \"date modified\" column as a \"date created\" column. The results look right, but they're based on the wrong thing."
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "Confident guesses. Claude Code doesn't always flag uncertainty. If a spreadsheet has ambiguous column headers, it picks an interpretation and moves forward."
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "None of these are disasters.\nBut if you forward a report to your manager with slightly wrong numbers, or make a decision based on a misread dataset, the consequences land on you — not on the tool."
        },
        {
            "heading": "the-trust-then-verify-gap",
            "content": "The gap between \"this looks right\" and \"this is right\" is yours to close."
        },
        {
            "heading": "what-to-check-and-how",
            "content": "Checking doesn't mean auditing every line.\nIt means building a few quick habits that catch the most common issues."
        },
        {
            "heading": "does-the-result-match-what-you-asked-for",
            "content": "Start with the obvious.\nRead what Claude Code produced and compare it to what you requested."
        },
        {
            "heading": "does-the-result-match-what-you-asked-for",
            "content": "If you asked for a summary of Q4 data and the output includes Q3 numbers, something went wrong.\nIf you asked for a table sorted by revenue and it's sorted by date, that's a miss."
        },
        {
            "heading": "does-the-result-match-what-you-asked-for",
            "content": "This is the check people skip most often.\nThe result looks professional, the brain says \"close enough,\" and you're already on to the next thing."
        },
        {
            "heading": "do-the-numbers-pass-the-smell-test",
            "content": "You know your business.\nIf the monthly revenue total looks wildly different from what you'd expect, pause."
        },
        {
            "heading": "do-the-numbers-pass-the-smell-test",
            "content": "You don't need to recalculate everything.\nJust ask yourself: does this number make sense?\nIs it in the right ballpark?\nIf your company typically does $200K per month and the report says $2M, that's worth questioning even if you don't know exactly where the error is."
        },
        {
            "heading": "do-the-numbers-pass-the-smell-test",
            "content": "Spot-check a few specific data points.\nPick three to five numbers from the output and verify them against the original source.\nOpen the spreadsheet, find those rows, and confirm they match."
        },
        {
            "heading": "did-it-change-anything-unexpected",
            "content": "When Claude Code edits files, scan the summary for surprises.\nIf you asked it to update phone numbers in a contact list, check that it didn't also rename columns, reorder rows, or delete any records in the process."
        },
        {
            "heading": "did-it-change-anything-unexpected",
            "content": "Claude Code usually does exactly what you ask.\nBut occasionally it \"helps\" by tidying up things you didn't mention.\nIf you see changes you didn't request, ask about them before moving on."
        },
        {
            "heading": "open-the-actual-file",
            "content": "This is the most reliable check: look at the output file directly."
        },
        {
            "heading": "open-the-actual-file",
            "content": "If Claude Code created a report, open it.\nIf it cleaned up a spreadsheet, open the spreadsheet.\nDon't rely only on the summary Claude Code shows you in the terminal — look at the actual file."
        },
        {
            "heading": "open-the-actual-file",
            "content": "For a data file, scroll through a few sections.\nFor a document, read the introduction and conclusion.\nFor a web page, open it in your browser."
        },
        {
            "heading": "open-the-actual-file",
            "content": "This takes an extra 30 seconds, and it catches things that summaries miss."
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "Data is where careful checking matters most."
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "Claude Code works with your actual files, so it's usually more accurate than chat-based AI tools that truncate or sample large datasets.\nBut \"more accurate\" is not \"always right.\""
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "A few common data issues worth watching for:"
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "Column misreading. If your spreadsheet has a column called \"Amount,\" Claude Code might not know whether that's revenue, cost, or something else. Check that it read your columns the way you intended."
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "Missing rows. If a file has formatting quirks or hidden rows, Claude Code might skip some records. Compare the row count in the result to what you know is in the original."
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "Rounding and blank cells. When Claude Code calculates averages or totals, it makes choices about rounding and how to handle empty cells. Those choices might not match yours."
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "Dates. Date columns are a common source of quiet errors. \"January\" in your data could shift to \"December\" if time zones change during conversion."
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "These don't happen all the time.\nBut they happen often enough that a 30-second spot check is worth the effort."
        },
        {
            "heading": "when-claude-code-gets-numbers-wrong",
            "content": "Tip: When you need to verify data results, ask Claude Code: \"Show me the first 10 rows you used for this calculation.\" Comparing those rows to the original file is the fastest way to catch interpretation errors."
        },
        {
            "heading": "building-the-review-habit",
            "content": "This doesn't need to be a formal process.\nMore like a reflex — a quick scan before you move on."
        },
        {
            "heading": "building-the-review-habit",
            "content": "Here's a pattern that takes less than a minute:"
        },
        {
            "heading": "building-the-review-habit",
            "content": "Read the summary. Does it describe what you asked for?"
        },
        {
            "heading": "building-the-review-habit",
            "content": "Check the scope. Did it touch only the files or data you intended?"
        },
        {
            "heading": "building-the-review-habit",
            "content": "Spot-check three values. Pick a few numbers and compare to the original."
        },
        {
            "heading": "building-the-review-habit",
            "content": "Open the file. Look at the actual result, not the terminal summary."
        },
        {
            "heading": "building-the-review-habit",
            "content": "The manager test. Would you send this to your manager right now? If something feels off, dig in before moving on."
        },
        {
            "heading": "building-the-review-habit",
            "content": "Over time, this becomes automatic.\nYou'll develop a sense for when something needs a closer look and when it's clearly fine."
        },
        {
            "heading": "building-the-review-habit",
            "content": "The goal isn't to distrust Claude Code.\nIt's to trust yourself to catch the occasional issue before it matters."
        },
        {
            "heading": "asking-claude-code-to-double-check-itself",
            "content": "You can ask Claude Code to verify its own work.\nAfter it produces a result, try something like:"
        },
        {
            "heading": "asking-claude-code-to-double-check-itself",
            "content": "\"Can you double-check that total? Walk me through the calculation.\""
        },
        {
            "heading": "asking-claude-code-to-double-check-itself",
            "content": "\"Are there any rows in the original data that didn't make it into this summary?\""
        },
        {
            "heading": "asking-claude-code-to-double-check-itself",
            "content": "\"Show me where in the file you got that number.\""
        },
        {
            "heading": "asking-claude-code-to-double-check-itself",
            "content": "Claude Code will go back through its steps and often catch its own mistakes.\nThis isn't foolproof — it can sometimes re-confirm an error it already made — but it catches more issues than you'd expect, especially with math and data."
        },
        {
            "heading": "asking-claude-code-to-double-check-itself",
            "content": "Think of it as asking a colleague to re-read their email before hitting send."
        },
        {
            "heading": "whats-next",
            "content": "You now know how to give good instructions and check what comes back."
        },
        {
            "heading": "whats-next",
            "content": "But what do you do when the result is close but not quite right?\nThat's iteration — asking for adjustments without starting over."
        }
    ],
    "headings": [
        {
            "id": "good-instructions-are-half-the-job",
            "content": "Good instructions are half the job"
        },
        {
            "id": "how-claude-code-shows-its-work",
            "content": "How Claude Code shows its work"
        },
        {
            "id": "the-trust-then-verify-gap",
            "content": "The trust-then-verify gap"
        },
        {
            "id": "what-to-check-and-how",
            "content": "What to check, and how"
        },
        {
            "id": "does-the-result-match-what-you-asked-for",
            "content": "Does the result match what you asked for?"
        },
        {
            "id": "do-the-numbers-pass-the-smell-test",
            "content": "Do the numbers pass the smell test?"
        },
        {
            "id": "did-it-change-anything-unexpected",
            "content": "Did it change anything unexpected?"
        },
        {
            "id": "open-the-actual-file",
            "content": "Open the actual file"
        },
        {
            "id": "when-claude-code-gets-numbers-wrong",
            "content": "When Claude Code gets numbers wrong"
        },
        {
            "id": "building-the-review-habit",
            "content": "Building the review habit"
        },
        {
            "id": "asking-claude-code-to-double-check-itself",
            "content": "Asking Claude Code to double-check itself"
        },
        {
            "id": "whats-next",
            "content": "What's next"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#good-instructions-are-half-the-job",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Good instructions are half the job"
        })
    },
    {
        depth: 2,
        url: "#how-claude-code-shows-its-work",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "How Claude Code shows its work"
        })
    },
    {
        depth: 2,
        url: "#the-trust-then-verify-gap",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The trust-then-verify gap"
        })
    },
    {
        depth: 2,
        url: "#what-to-check-and-how",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What to check, and how"
        })
    },
    {
        depth: 3,
        url: "#does-the-result-match-what-you-asked-for",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Does the result match what you asked for?"
        })
    },
    {
        depth: 3,
        url: "#do-the-numbers-pass-the-smell-test",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Do the numbers pass the smell test?"
        })
    },
    {
        depth: 3,
        url: "#did-it-change-anything-unexpected",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Did it change anything unexpected?"
        })
    },
    {
        depth: 3,
        url: "#open-the-actual-file",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Open the actual file"
        })
    },
    {
        depth: 2,
        url: "#when-claude-code-gets-numbers-wrong",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "When Claude Code gets numbers wrong"
        })
    },
    {
        depth: 2,
        url: "#building-the-review-habit",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Building the review habit"
        })
    },
    {
        depth: 2,
        url: "#asking-claude-code-to-double-check-itself",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Asking Claude Code to double-check itself"
        })
    },
    {
        depth: 2,
        url: "#whats-next",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What's next"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        blockquote: "blockquote",
        em: "em",
        h2: "h2",
        h3: "h3",
        li: "li",
        ol: "ol",
        p: "p",
        strong: "strong",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "good-instructions-are-half-the-job",
                children: "Good instructions are half the job"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You've learned how to give clear, specific instructions.\nThat's the first half of working with Claude Code.\nThe second half is checking what comes back."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Claude Code is good at producing results that ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "look"
                    }),
                    " right.\nClean formatting. Confident language. Well-organized output.\nBut looking right and being right are not the same thing."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Get into the habit of reviewing what Claude Code gives you before you act on it.\nNot because the tool is unreliable, but because even your best colleague deserves a second pair of eyes."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "how-claude-code-shows-its-work",
                children: "How Claude Code shows its work"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "When Claude Code finishes a task, it doesn't just say \"done.\"\nIt shows you what happened.\nWhat you see depends on what you asked it to do."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "When it answers a question"
                    }),
                    ", you get a plain text response.\nAsk \"how many rows are in this spreadsheet?\" and you get a number with a brief explanation.\nAsk \"what are the top five customers by revenue?\" and you get a table or list."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "When it changes a file"
                    }),
                    ", you see a summary of what changed.\nClaude Code shows which files it touched, what it added, and what it removed.\nFor text files, it highlights the specific lines that are different — green for new content, red for removed content.\nThese are called diffs, and they're how you can see exactly what changed without reading the entire file."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You don't need to understand every line of a diff.\nFocus on the parts you care about: did the right file change?\nDo the new values look correct?\nWas anything removed that shouldn't have been?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "When it runs a command"
                    }),
                    ", you see the command itself and its output.\nIf Claude Code converted a batch of files, you'll see which files were processed and whether any errors came up.\nIf it analyzed data, you'll see the results printed out."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "When it creates something new"
                    }),
                    ", like a report or a web page, it tells you the file name and where it saved it.\nYou can then open that file to check the result directly."
                ]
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
                            " You don't need to understand the technical details. Focus on the result: is it what you asked for? Does it make sense?"
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-trust-then-verify-gap",
                children: "The trust-then-verify gap"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "AI output looks polished.\nWell-formatted, confidently stated, reads like it was written by someone who knows what they're doing.\nLanguage models are built to produce fluent, authoritative-sounding text."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Fluent doesn't always mean accurate."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "AI tools can produce results that \"appear plausible but contain fabricated or inaccurate information,\" to use the academic phrasing.\nPeople — even experienced ones — tend to trust results that sound confident, without checking whether they're actually correct.\nThere's something about clean formatting and a declarative tone that switches off the critical-thinking reflex."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "In practice, this shows up as:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Numbers that are close but not exact."
                            }),
                            " Claude Code might report \"427 rows\" when the actual count is 431. The number looks reasonable, so you don't question it."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Summaries that quietly drop something."
                            }),
                            " A summary of a report might read well but leave out the one paragraph that changes the conclusion."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Misread data."
                            }),
                            " Claude Code might treat a \"date modified\" column as a \"date created\" column. The results look right, but they're based on the wrong thing."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Confident guesses."
                            }),
                            " Claude Code doesn't always flag uncertainty. If a spreadsheet has ambiguous column headers, it picks an interpretation and moves forward."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "None of these are disasters.\nBut if you forward a report to your manager with slightly wrong numbers, or make a decision based on a misread dataset, the consequences land on you — not on the tool."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "The gap between \"this looks right\" and \"this ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "is"
                    }),
                    " right\" is yours to close."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-to-check-and-how",
                children: "What to check, and how"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Checking doesn't mean auditing every line.\nIt means building a few quick habits that catch the most common issues."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "does-the-result-match-what-you-asked-for",
                children: "Does the result match what you asked for?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Start with the obvious.\nRead what Claude Code produced and compare it to what you requested."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you asked for a summary of Q4 data and the output includes Q3 numbers, something went wrong.\nIf you asked for a table sorted by revenue and it's sorted by date, that's a miss."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is the check people skip most often.\nThe result looks professional, the brain says \"close enough,\" and you're already on to the next thing."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "do-the-numbers-pass-the-smell-test",
                children: "Do the numbers pass the smell test?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You know your business.\nIf the monthly revenue total looks wildly different from what you'd expect, pause."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You don't need to recalculate everything.\nJust ask yourself: does this number make sense?\nIs it in the right ballpark?\nIf your company typically does $200K per month and the report says $2M, that's worth questioning even if you don't know exactly where the error is."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Spot-check a few specific data points.\nPick three to five numbers from the output and verify them against the original source.\nOpen the spreadsheet, find those rows, and confirm they match."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "did-it-change-anything-unexpected",
                children: "Did it change anything unexpected?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "When Claude Code edits files, scan the summary for surprises.\nIf you asked it to update phone numbers in a contact list, check that it didn't also rename columns, reorder rows, or delete any records in the process."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code usually does exactly what you ask.\nBut occasionally it \"helps\" by tidying up things you didn't mention.\nIf you see changes you didn't request, ask about them before moving on."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h3, {
                id: "open-the-actual-file",
                children: "Open the actual file"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is the most reliable check: look at the output file directly."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If Claude Code created a report, open it.\nIf it cleaned up a spreadsheet, open the spreadsheet.\nDon't rely only on the summary Claude Code shows you in the terminal — look at the actual file."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "For a data file, scroll through a few sections.\nFor a document, read the introduction and conclusion.\nFor a web page, open it in your browser."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This takes an extra 30 seconds, and it catches things that summaries miss."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "when-claude-code-gets-numbers-wrong",
                children: "When Claude Code gets numbers wrong"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Data is where careful checking matters most."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code works with your actual files, so it's usually more accurate than chat-based AI tools that truncate or sample large datasets.\nBut \"more accurate\" is not \"always right.\""
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "A few common data issues worth watching for:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Column misreading."
                            }),
                            " If your spreadsheet has a column called \"Amount,\" Claude Code might not know whether that's revenue, cost, or something else. Check that it read your columns the way you intended."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Missing rows."
                            }),
                            " If a file has formatting quirks or hidden rows, Claude Code might skip some records. Compare the row count in the result to what you know is in the original."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Rounding and blank cells."
                            }),
                            " When Claude Code calculates averages or totals, it makes choices about rounding and how to handle empty cells. Those choices might not match yours."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Dates."
                            }),
                            " Date columns are a common source of quiet errors. \"January\" in your data could shift to \"December\" if time zones change during conversion."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "These don't happen all the time.\nBut they happen often enough that a 30-second spot check is worth the effort."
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
                            " When you need to verify data results, ask Claude Code: \"Show me the first 10 rows you used for this calculation.\" Comparing those rows to the original file is the fastest way to catch interpretation errors."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "building-the-review-habit",
                children: "Building the review habit"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This doesn't need to be a formal process.\nMore like a reflex — a quick scan before you move on."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's a pattern that takes less than a minute:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ol, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Read the summary."
                            }),
                            " Does it describe what you asked for?"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Check the scope."
                            }),
                            " Did it touch only the files or data you intended?"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Spot-check three values."
                            }),
                            " Pick a few numbers and compare to the original."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Open the file."
                            }),
                            " Look at the actual result, not the terminal summary."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "The manager test."
                            }),
                            " Would you send this to your manager right now? If something feels off, dig in before moving on."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Over time, this becomes automatic.\nYou'll develop a sense for when something needs a closer look and when it's clearly fine."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "The goal isn't to distrust Claude Code.\nIt's to trust ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "yourself"
                    }),
                    " to catch the occasional issue before it matters."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "asking-claude-code-to-double-check-itself",
                children: "Asking Claude Code to double-check itself"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can ask Claude Code to verify its own work.\nAfter it produces a result, try something like:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Can you double-check that total? Walk me through the calculation.\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Are there any rows in the original data that didn't make it into this summary?\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Show me where in the file you got that number.\""
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code will go back through its steps and often catch its own mistakes.\nThis isn't foolproof — it can sometimes re-confirm an error it already made — but it catches more issues than you'd expect, especially with math and data."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Think of it as asking a colleague to re-read their email before hitting send."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "whats-next",
                children: "What's next"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You now know how to give good instructions and check what comes back."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "But what do you do when the result is close but not quite right?\nThat's iteration — asking for adjustments without starting over."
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/02-giving-good-instructions.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "Giving Good Instructions",
    "description": "How to describe what you want so Claude Code gets it right — with practical techniques for clear, specific communication.",
    "module": 2,
    "page": 2,
    "section": "2.2",
    "topic": "Describing outcomes, being specific, the colleague test, and the interview-me technique"
};
let structuredData = {
    "contents": [
        {
            "heading": "the-single-most-useful-skill",
            "content": "Everything else in this course builds on one thing: how well you describe what you want."
        },
        {
            "heading": "the-single-most-useful-skill",
            "content": "Claude Code is smart, but it's not a mind reader.\nWhen you type a vague request, you get a vague result.\nWhen you describe exactly what \"done\" looks like, you get something you can actually use."
        },
        {
            "heading": "the-single-most-useful-skill",
            "content": "What follows are techniques for writing instructions that work on the first try.\nOr at least get close enough that one small adjustment finishes the job."
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "The most common mistake new users make is trying to tell Claude Code how to do something instead of what they want."
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "You don't need to know the steps.\nThat's Claude Code's job.\nYour job is to describe what \"finished\" looks like."
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "Here's the difference:"
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "Instead of this"
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "Try this"
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "\"Open each file, find dates in MM/DD/YYYY format, and change them to...\""
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "\"Change all dates in these reports to use the format January 15, 2026 instead of 01/15/2026\""
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "\"Create a new folder called images, then go through each file and check the extension, and if it's jpg or png then move it to...\""
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "\"Organize the files in this folder into subfolders by type — documents together, images together, spreadsheets together\""
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "\"Read the CSV, count the rows, group by the column called region, sum the revenue column...\""
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "\"Show me total revenue by region from this sales data\""
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "Notice the pattern.\nThe second column focuses on the result.\nClaude Code figures out the steps on its own."
        },
        {
            "heading": "describe-the-outcome-not-the-steps",
            "content": "This might feel backwards if you're used to giving detailed instructions to people.\nBut Claude Code works best when you describe the destination and let it pick the route."
        },
        {
            "heading": "vague-vs-specific",
            "content": "Being outcome-focused doesn't mean being vague.\nThe more specific you are about what you want, the better the result."
        },
        {
            "heading": "vague-vs-specific",
            "content": "Compare these:"
        },
        {
            "heading": "vague-vs-specific",
            "content": "Vague"
        },
        {
            "heading": "vague-vs-specific",
            "content": "Specific"
        },
        {
            "heading": "vague-vs-specific",
            "content": "\"Clean up this data\""
        },
        {
            "heading": "vague-vs-specific",
            "content": "\"Remove duplicate rows, fill in missing zip codes based on the city column, and standardize phone numbers to (XXX) XXX-XXXX format\""
        },
        {
            "heading": "vague-vs-specific",
            "content": "\"Make a report\""
        },
        {
            "heading": "vague-vs-specific",
            "content": "\"Create a summary of Q4 sales by product category, with totals and percent change from Q3, formatted as a table\""
        },
        {
            "heading": "vague-vs-specific",
            "content": "\"Fix the names\""
        },
        {
            "heading": "vague-vs-specific",
            "content": "\"Make all company names consistent — use the full legal name, capitalize correctly, and remove extra spaces\""
        },
        {
            "heading": "vague-vs-specific",
            "content": "\"Summarize this\""
        },
        {
            "heading": "vague-vs-specific",
            "content": "\"Write a three-paragraph summary of this document for my manager, focusing on the budget implications and the recommended timeline\""
        },
        {
            "heading": "vague-vs-specific",
            "content": "The vague versions leave Claude Code guessing.\nWhat does \"clean up\" mean?\nWhich names need fixing, and how?\nWhat counts as a good summary?"
        },
        {
            "heading": "vague-vs-specific",
            "content": "The specific versions answer those questions upfront.\nClaude Code spends its effort on the actual work instead of guessing what you meant."
        },
        {
            "heading": "vague-vs-specific",
            "content": "Tip: If your instruction would make sense as a subject line but not as an email body, it's too vague. Add the details you'd include in the actual email."
        },
        {
            "heading": "the-colleague-test",
            "content": "Here's a reliable gut-check for whether your instructions are clear enough."
        },
        {
            "heading": "the-colleague-test",
            "content": "Anthropic, the company behind Claude Code, calls it the colleague test:"
        },
        {
            "heading": "the-colleague-test",
            "content": "Read your instructions as if you were sending them to a colleague who has never seen your files and knows nothing about your project. Would they know what to do?"
        },
        {
            "heading": "the-colleague-test",
            "content": "If a smart but uninformed colleague would ask follow-up questions, Claude Code will have the same questions — it just won't always ask them.\nInstead, it might guess. And the guess might be wrong."
        },
        {
            "heading": "the-colleague-test",
            "content": "Here's what the colleague test catches:"
        },
        {
            "heading": "the-colleague-test",
            "content": "Missing context. \"Update the report\" — which report? Update it how?"
        },
        {
            "heading": "the-colleague-test",
            "content": "Assumed knowledge. \"Use the usual format\" — Claude Code doesn't know your usual format."
        },
        {
            "heading": "the-colleague-test",
            "content": "Ambiguous terms. \"Make it better\" — better how? More concise? More detailed? Different tone?"
        },
        {
            "heading": "the-colleague-test",
            "content": "Before you hit Enter, read your instruction once more and ask: would someone with no context understand exactly what I want?"
        },
        {
            "heading": "tell-claude-code-about-purpose-and-audience",
            "content": "The biggest upgrade you can give any instruction is adding who it's for and why you need it."
        },
        {
            "heading": "tell-claude-code-about-purpose-and-audience",
            "content": "Compare:"
        },
        {
            "heading": "tell-claude-code-about-purpose-and-audience",
            "content": "The first version might give you a data dump with averages and row counts.\nThe second version gives you something you can actually put on a slide."
        },
        {
            "heading": "tell-claude-code-about-purpose-and-audience",
            "content": "Purpose changes everything.\nWhen Claude Code knows the result is headed to your manager, a client, or a slide deck, it adjusts tone, length, and level of detail to match."
        },
        {
            "heading": "tell-claude-code-about-purpose-and-audience",
            "content": "Think about including:"
        },
        {
            "heading": "tell-claude-code-about-purpose-and-audience",
            "content": "Who will read it — \"This is for my team's weekly standup\" vs. \"This is for the VP of Sales.\""
        },
        {
            "heading": "tell-claude-code-about-purpose-and-audience",
            "content": "What you'll do with the result — \"I need to paste this into a slide deck\" vs. \"I need this as a CSV I can open in Excel.\""
        },
        {
            "heading": "tell-claude-code-about-purpose-and-audience",
            "content": "How much detail you need — \"Give me the highlights\" vs. \"I need every line item broken out.\""
        },
        {
            "heading": "provide-an-example",
            "content": "When words aren't enough, show Claude Code what you want."
        },
        {
            "heading": "provide-an-example",
            "content": "If you need files renamed in a specific pattern, show the pattern:"
        },
        {
            "heading": "provide-an-example",
            "content": "If you want data formatted a certain way, describe one row:"
        },
        {
            "heading": "provide-an-example",
            "content": "If you want a summary in a particular style, share an example of a summary you liked from a previous project."
        },
        {
            "heading": "provide-an-example",
            "content": "One concrete example often communicates more than three paragraphs of description."
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "For bigger requests, there's a technique that flips the whole thing around."
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "Instead of trying to think of everything upfront, let Claude Code ask you the questions:"
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "Claude Code comes back with questions you hadn't considered: What time period should the report cover? How should projects be grouped? What does \"on track\" vs. \"at risk\" mean for your team? Should it include budget numbers?"
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "You answer each one, and by the end Claude Code has a clear picture of what you need.\nOften a clearer picture than you had yourself before the conversation started."
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "This technique works especially well when:"
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "You know what you want but aren't sure how to describe it completely"
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "The task has a lot of details and you don't want to miss something important"
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "You've never done this kind of task before and aren't sure what the right questions are"
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "You can also keep it brief:"
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "That single sentence prevents a lot of back-and-forth later."
        },
        {
            "heading": "let-claude-code-interview-you",
            "content": "Tip: When Claude Code asks you questions, it often presents multiple-choice options. You can pick one, or choose \"Other\" and type your own answer. There are no wrong answers — you're just telling it what you need."
        },
        {
            "heading": "when-vague-is-okay",
            "content": "After all that advice about being specific, here's the counterpoint: not every instruction needs to be a detailed brief."
        },
        {
            "heading": "when-vague-is-okay",
            "content": "Sometimes you're exploring.\nYou don't know what you want yet, and that's fine.\nVague instructions are great for exploration:"
        },
        {
            "heading": "when-vague-is-okay",
            "content": "\"What would you improve about this report?\""
        },
        {
            "heading": "when-vague-is-okay",
            "content": "\"What patterns do you see in this data?\""
        },
        {
            "heading": "when-vague-is-okay",
            "content": "\"How could these files be better organized?\""
        },
        {
            "heading": "when-vague-is-okay",
            "content": "These work when you're willing to look at what comes back and then steer from there.\nThe distinction that matters: are you exploring or executing?\nExploring, keep it loose.\nExecuting, be specific."
        },
        {
            "heading": "a-quick-reference",
            "content": "Before you type your next instruction, run through this checklist:"
        },
        {
            "heading": "a-quick-reference",
            "content": "What does \"done\" look like? Describe the result, not the steps."
        },
        {
            "heading": "a-quick-reference",
            "content": "Would a colleague understand? Read it as if someone with no context had to act on it."
        },
        {
            "heading": "a-quick-reference",
            "content": "Who is it for? Mention the audience if it's relevant."
        },
        {
            "heading": "a-quick-reference",
            "content": "Can you show an example? One example beats three paragraphs of description."
        },
        {
            "heading": "a-quick-reference",
            "content": "Is it big enough to interview? For complex tasks, let Claude Code ask the questions."
        },
        {
            "heading": "a-quick-reference",
            "content": "These habits carry over, by the way.\nClear instructions to Claude Code make you clearer in emails, briefs, and meetings too."
        },
        {
            "heading": "a-quick-reference",
            "content": "Next up: how to check what Claude Code gives you back, and what to look for before you trust the result."
        }
    ],
    "headings": [
        {
            "id": "the-single-most-useful-skill",
            "content": "The single most useful skill"
        },
        {
            "id": "describe-the-outcome-not-the-steps",
            "content": "Describe the outcome, not the steps"
        },
        {
            "id": "vague-vs-specific",
            "content": "Vague vs. specific"
        },
        {
            "id": "the-colleague-test",
            "content": "The colleague test"
        },
        {
            "id": "tell-claude-code-about-purpose-and-audience",
            "content": "Tell Claude Code about purpose and audience"
        },
        {
            "id": "provide-an-example",
            "content": "Provide an example"
        },
        {
            "id": "let-claude-code-interview-you",
            "content": "Let Claude Code interview you"
        },
        {
            "id": "when-vague-is-okay",
            "content": "When vague is okay"
        },
        {
            "id": "a-quick-reference",
            "content": "A quick reference"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#the-single-most-useful-skill",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The single most useful skill"
        })
    },
    {
        depth: 2,
        url: "#describe-the-outcome-not-the-steps",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Describe the outcome, not the steps"
        })
    },
    {
        depth: 2,
        url: "#vague-vs-specific",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Vague vs. specific"
        })
    },
    {
        depth: 2,
        url: "#the-colleague-test",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The colleague test"
        })
    },
    {
        depth: 2,
        url: "#tell-claude-code-about-purpose-and-audience",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Tell Claude Code about purpose and audience"
        })
    },
    {
        depth: 2,
        url: "#provide-an-example",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Provide an example"
        })
    },
    {
        depth: 2,
        url: "#let-claude-code-interview-you",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Let Claude Code interview you"
        })
    },
    {
        depth: 2,
        url: "#when-vague-is-okay",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "When vague is okay"
        })
    },
    {
        depth: 2,
        url: "#a-quick-reference",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "A quick reference"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        blockquote: "blockquote",
        code: "code",
        em: "em",
        h2: "h2",
        li: "li",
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
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-single-most-useful-skill",
                children: "The single most useful skill"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Everything else in this course builds on one thing: how well you describe what you want."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code is smart, but it's not a mind reader.\nWhen you type a vague request, you get a vague result.\nWhen you describe exactly what \"done\" looks like, you get something you can actually use."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "What follows are techniques for writing instructions that work on the first try.\nOr at least get close enough that one small adjustment finishes the job."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "describe-the-outcome-not-the-steps",
                children: "Describe the outcome, not the steps"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "The most common mistake new users make is trying to tell Claude Code ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "how"
                    }),
                    " to do something instead of ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "what"
                    }),
                    " they want."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You don't need to know the steps.\nThat's Claude Code's job.\nYour job is to describe what \"finished\" looks like."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's the difference:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Instead of this"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Try this"
                                })
                            ]
                        })
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Open each file, find dates in MM/DD/YYYY format, and change them to...\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Change all dates in these reports to use the format January 15, 2026 instead of 01/15/2026\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Create a new folder called images, then go through each file and check the extension, and if it's jpg or png then move it to...\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Organize the files in this folder into subfolders by type — documents together, images together, spreadsheets together\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Read the CSV, count the rows, group by the column called region, sum the revenue column...\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Show me total revenue by region from this sales data\""
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Notice the pattern.\nThe second column focuses on the result.\nClaude Code figures out the steps on its own."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This might feel backwards if you're used to giving detailed instructions to people.\nBut Claude Code works best when you describe the destination and let it pick the route."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "vague-vs-specific",
                children: "Vague vs. specific"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Being outcome-focused doesn't mean being vague.\nThe more specific you are about what you want, the better the result."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Compare these:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Vague"
                                }),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.th, {
                                    children: "Specific"
                                })
                            ]
                        })
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Clean up this data\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Remove duplicate rows, fill in missing zip codes based on the city column, and standardize phone numbers to (XXX) XXX-XXXX format\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Make a report\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Create a summary of Q4 sales by product category, with totals and percent change from Q3, formatted as a table\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Fix the names\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Make all company names consistent — use the full legal name, capitalize correctly, and remove extra spaces\""
                                    })
                                ]
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Summarize this\""
                                    }),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.td, {
                                        children: "\"Write a three-paragraph summary of this document for my manager, focusing on the budget implications and the recommended timeline\""
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The vague versions leave Claude Code guessing.\nWhat does \"clean up\" mean?\nWhich names need fixing, and how?\nWhat counts as a good summary?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The specific versions answer those questions upfront.\nClaude Code spends its effort on the actual work instead of guessing what you meant."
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
                            " If your instruction would make sense as a subject line but not as an email body, it's too vague. Add the details you'd include in the actual email."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-colleague-test",
                children: "The colleague test"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's a reliable gut-check for whether your instructions are clear enough."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Anthropic, the company behind Claude Code, calls it the colleague test:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                    children: "Read your instructions as if you were sending them to a colleague who has never seen your files and knows nothing about your project. Would they know what to do?"
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If a smart but uninformed colleague would ask follow-up questions, Claude Code will have the same questions — it just won't always ask them.\nInstead, it might guess. And the guess might be wrong."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's what the colleague test catches:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Missing context."
                            }),
                            " \"Update the report\" — which report? Update it how?"
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Assumed knowledge."
                            }),
                            " \"Use the usual format\" — Claude Code doesn't know your usual format."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Ambiguous terms."
                            }),
                            " \"Make it better\" — better how? More concise? More detailed? Different tone?"
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Before you hit Enter, read your instruction once more and ask: would someone with no context understand exactly what I want?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "tell-claude-code-about-purpose-and-audience",
                children: "Tell Claude Code about purpose and audience"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "The biggest upgrade you can give any instruction is adding ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "who it's for"
                    }),
                    " and ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "why you need it"
                    }),
                    "."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Compare:"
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
                                children: "Summarize this sales data"
                            })
                        })
                    })
                })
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
                                children: "Summarize this sales data for a board presentation. The audience is non-technical executives. Focus on trends and recommendations, not raw numbers. Keep it to one page."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The first version might give you a data dump with averages and row counts.\nThe second version gives you something you can actually put on a slide."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Purpose changes everything.\nWhen Claude Code knows the result is headed to your manager, a client, or a slide deck, it adjusts tone, length, and level of detail to match."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Think about including:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Who will read it — \"This is for my team's weekly standup\" vs. \"This is for the VP of Sales.\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "What you'll do with the result — \"I need to paste this into a slide deck\" vs. \"I need this as a CSV I can open in Excel.\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "How much detail you need — \"Give me the highlights\" vs. \"I need every line item broken out.\""
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "provide-an-example",
                children: "Provide an example"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "When words aren't enough, show Claude Code what you want."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you need files renamed in a specific pattern, show the pattern:"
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
                                    children: "Rename the files in this folder to match this format: YYYY-MM-DD_client-name_document-type.pdf"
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
                                    children: "For example: 2026-01-15_acme-corp_invoice.pdf"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you want data formatted a certain way, describe one row:"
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
                                    children: "Reformat this contact list so each entry looks like:"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Name: Jane Smith"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Company: Acme Corp"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Phone: (555) 123-4567"
                                })
                            }),
                            "\n",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                className: "line",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                    children: "Email: jane@acme.com"
                                })
                            })
                        ]
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "If you want a summary in a particular style, share an example of a summary you liked from a previous project."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "One concrete example often communicates more than three paragraphs of description."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "let-claude-code-interview-you",
                children: "Let Claude Code interview you"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "For bigger requests, there's a technique that flips the whole thing around."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Instead of trying to think of everything upfront, let Claude Code ask ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.em, {
                        children: "you"
                    }),
                    " the questions:"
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
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                            className: "line",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                children: "I want to create a report that tracks our team's project status. Before you start, interview me about what I need — ask me about format, audience, what data to include, and anything else you need to know."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code comes back with questions you hadn't considered: What time period should the report cover? How should projects be grouped? What does \"on track\" vs. \"at risk\" mean for your team? Should it include budget numbers?"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You answer each one, and by the end Claude Code has a clear picture of what you need.\nOften a clearer picture than you had yourself before the conversation started."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This technique works especially well when:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You know what you want but aren't sure how to describe it completely"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "The task has a lot of details and you don't want to miss something important"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "You've never done this kind of task before and aren't sure what the right questions are"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can also keep it brief:"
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
                                children: "Before you start, ask me any clarifying questions."
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "That single sentence prevents a lot of back-and-forth later."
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
                            " When Claude Code asks you questions, it often presents multiple-choice options. You can pick one, or choose \"Other\" and type your own answer. There are no wrong answers — you're just telling it what you need."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "when-vague-is-okay",
                children: "When vague is okay"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "After all that advice about being specific, here's the counterpoint: not every instruction needs to be a detailed brief."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Sometimes you're exploring.\nYou don't know what you want yet, and that's fine.\nVague instructions are great for exploration:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"What would you improve about this report?\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"What patterns do you see in this data?\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"How could these files be better organized?\""
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "These work when you're willing to look at what comes back and then steer from there.\nThe distinction that matters: are you exploring or executing?\nExploring, keep it loose.\nExecuting, be specific."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "a-quick-reference",
                children: "A quick reference"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Before you type your next instruction, run through this checklist:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "What does \"done\" look like?"
                            }),
                            " Describe the result, not the steps."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Would a colleague understand?"
                            }),
                            " Read it as if someone with no context had to act on it."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Who is it for?"
                            }),
                            " Mention the audience if it's relevant."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Can you show an example?"
                            }),
                            " One example beats three paragraphs of description."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Is it big enough to interview?"
                            }),
                            " For complex tasks, let Claude Code ask the questions."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "These habits carry over, by the way.\nClear instructions to Claude Code make you clearer in emails, briefs, and meetings too."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Next up: how to check what Claude Code gives you back, and what to look for before you trust the result."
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
"[project]/courses/claude-code-nontechnical/content/docs/module-02/01-what-claude-code-can-see-and-do.mdx.js?collection=docs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
    "title": "What Claude Code Can See and Do",
    "description": "Understanding what files Claude Code can access, what it can change, and how its workspace boundaries keep you in control.",
    "module": 2,
    "page": 1,
    "section": "2.1",
    "topic": "The working directory concept, file access boundaries, and permission model"
};
let structuredData = {
    "contents": [
        {
            "heading": "the-folder-is-the-workspace",
            "content": "In Module 1, you learned to navigate to a folder before starting Claude Code.\nThat wasn't a throwaway tip. It's the most important habit you'll build."
        },
        {
            "heading": "the-folder-is-the-workspace",
            "content": "The folder you start Claude Code in becomes its workspace.\nIt can see every file inside that folder, including files nested in subfolders.\nIt reads them on its own, without asking, because reading is how it figures out what you're working with."
        },
        {
            "heading": "the-folder-is-the-workspace",
            "content": "Think of it like inviting a colleague to sit at your desk.\nThey can look at everything spread out in front of them: your spreadsheets, your notes, the report you've been avoiding.\nThey can't see what's on someone else's desk across the room, and they definitely can't rummage through the filing cabinet in the other office.\nYour desk is the workspace."
        },
        {
            "heading": "the-folder-is-the-workspace",
            "content": "This is why starting Claude Code in the right folder matters.\nStart it in a folder full of sales reports, and it can read and work with every one of those reports.\nStart it in your home folder, and it's staring at thousands of files across your entire computer, most of which have nothing to do with what you're trying to accomplish."
        },
        {
            "heading": "the-folder-is-the-workspace",
            "content": "Tip: Before starting Claude Code, ask yourself: \"Which folder has the files I want to work with?\" Navigate there first, then type claude."
        },
        {
            "heading": "what-it-can-read",
            "content": "Claude Code can read any file in your workspace folder, its subfolders, and even files outside your workspace if it needs to look something up.\nIt does this quietly, without a permission prompt, because reading doesn't change anything."
        },
        {
            "heading": "what-it-can-read",
            "content": "You can ask questions like:"
        },
        {
            "heading": "what-it-can-read",
            "content": "\"What's in this spreadsheet?\""
        },
        {
            "heading": "what-it-can-read",
            "content": "\"How many files are in this folder?\""
        },
        {
            "heading": "what-it-can-read",
            "content": "\"Summarize the report in the Q4 subfolder.\""
        },
        {
            "heading": "what-it-can-read",
            "content": "\"Compare these two CSV files and tell me what's different.\""
        },
        {
            "heading": "what-it-can-read",
            "content": "Claude Code reads the files and gives you an answer.\nYou don't need to open the files first or copy-paste anything.\nYou describe what you want to know."
        },
        {
            "heading": "what-it-can-read",
            "content": "The read access is broad in practice.\nIf you start Claude Code in your projects/marketing folder, it can read everything inside projects/marketing/campaigns/, projects/marketing/assets/, and every other subfolder.\nIt can also peek at files elsewhere on your computer if it needs context, like checking a system setting or referencing a file you mentioned by its full path."
        },
        {
            "heading": "what-it-can-change",
            "content": "Here's where the boundaries tighten."
        },
        {
            "heading": "what-it-can-change",
            "content": "Claude Code can create, edit, and delete files, but only inside the folder where you started it and its subfolders.\nIt can't reach outside that boundary to modify files elsewhere on your computer."
        },
        {
            "heading": "what-it-can-change",
            "content": "Before it changes anything, it asks your permission.\nYou saw this in Module 1: Claude Code shows you what it plans to do and waits for you to approve.\nA file rename, a new file, an edit to an existing document — each one gets a permission prompt."
        },
        {
            "heading": "what-it-can-change",
            "content": "Two layers keep you in control:"
        },
        {
            "heading": "what-it-can-change",
            "content": "The boundary. Changes stay inside your workspace folder. Claude Code physically cannot modify files outside it."
        },
        {
            "heading": "what-it-can-change",
            "content": "The permission prompt. Even inside the boundary, every change needs your approval."
        },
        {
            "heading": "what-it-can-change",
            "content": "The boundary isn't a polite suggestion, either.\nOn macOS, the operating system enforces it at a deep level, using the same kind of sandboxing that keeps apps on your phone from reading each other's data.\nLinux has a similar mechanism.\nEven if something goes wrong, the operating system itself blocks any attempt to write outside the workspace."
        },
        {
            "heading": "what-it-can-change",
            "content": "Plain language: Think of your workspace folder as a fenced yard. Claude Code can rearrange everything inside the fence (with your permission). It can look over the fence at what's outside. But it can't reach over and move things in the neighbor's yard."
        },
        {
            "heading": "what-it-can-run",
            "content": "Beyond reading and editing files, Claude Code can run commands on your computer, the same kinds of things you'd type in the terminal yourself."
        },
        {
            "heading": "what-it-can-run",
            "content": "This is how it does things like:"
        },
        {
            "heading": "what-it-can-run",
            "content": "Processing a batch of images"
        },
        {
            "heading": "what-it-can-run",
            "content": "Converting file formats"
        },
        {
            "heading": "what-it-can-run",
            "content": "Running a script it created for you"
        },
        {
            "heading": "what-it-can-run",
            "content": "Checking how much storage a folder is using"
        },
        {
            "heading": "what-it-can-run",
            "content": "Commands are the most powerful thing Claude Code can do, and they get the strictest permissions.\nEvery command gets a permission prompt.\nWhen you approve a command for a specific project, Claude Code remembers that approval permanently for that project.\nFile edit approvals, by contrast, only last until you end the session."
        },
        {
            "heading": "what-it-can-run",
            "content": "You don't need to understand what the commands mean.\nClaude Code explains what it's about to do in plain language before asking permission.\nIf a command description doesn't make sense to you, say no and ask Claude Code to explain further or try a different approach."
        },
        {
            "heading": "what-it-cant-access",
            "content": "Claude Code has real limits on what it can reach."
        },
        {
            "heading": "what-it-cant-access",
            "content": "Other computers and servers. Claude Code works on your machine. It doesn't connect to your company's database, your team's shared drive (unless it's synced to a local folder), or remote servers."
        },
        {
            "heading": "what-it-cant-access",
            "content": "Anything requiring a login. It can't sign into websites, check your email, or access tools behind a password."
        },
        {
            "heading": "what-it-cant-access",
            "content": "The open internet (mostly). Claude Code doesn't browse the web the way you do. It can make specific requests, like downloading a file from a URL you give it, but it's not out there searching Google on your behalf."
        },
        {
            "heading": "what-it-cant-access",
            "content": "Other people's computers. This one seems obvious, but worth saying: Claude Code only works with files on your machine."
        },
        {
            "heading": "what-it-cant-access",
            "content": "These limits exist for good reasons, and they're worth keeping in mind when you're deciding whether Claude Code is the right tool for a task.\nFor anything that needs live web access or logins, Claude.ai in your browser is a better fit."
        },
        {
            "heading": "expanding-the-workspace",
            "content": "Sometimes the files you need live in two different folders.\nMaybe your data is in one place and your templates are somewhere else."
        },
        {
            "heading": "expanding-the-workspace",
            "content": "You can expand Claude Code's workspace by adding extra folders.\nWhen you start Claude Code, add --add-dir followed by the path to the extra folder:"
        },
        {
            "heading": "expanding-the-workspace",
            "content": "Or, if Claude Code is already running, use the /add-dir command inside the conversation:"
        },
        {
            "heading": "expanding-the-workspace",
            "content": "Now Claude Code can read and work with files in both your original folder and the one you added.\nThe same permission rules apply: it asks before making changes in either location."
        },
        {
            "heading": "expanding-the-workspace",
            "content": "Most of the time, you won't need this.\nIf your files are organized in one place, the default workspace is enough.\nBut it's good to know the option exists when your work spans multiple folders."
        },
        {
            "heading": "expanding-the-workspace",
            "content": "Tip: If you regularly work across the same set of folders, you can set this up permanently in your settings instead of typing it each time. We'll cover that in Module 8."
        },
        {
            "heading": "putting-it-together",
            "content": "Here's the short version:"
        },
        {
            "heading": "putting-it-together",
            "content": "Claude Code sees everything in your workspace folder and subfolders. Reading happens automatically."
        },
        {
            "heading": "putting-it-together",
            "content": "Claude Code changes only files inside your workspace, and only with your permission."
        },
        {
            "heading": "putting-it-together",
            "content": "Claude Code runs commands on your computer, with your permission for each one."
        },
        {
            "heading": "putting-it-together",
            "content": "Claude Code can't reach other computers, the internet, or files outside the workspace for writes."
        },
        {
            "heading": "putting-it-together",
            "content": "Start in the right folder. Review what it shows you. Say yes when you're ready."
        },
        {
            "heading": "putting-it-together",
            "content": "Next, you'll learn how to describe what you want so Claude Code gets it right the first time."
        }
    ],
    "headings": [
        {
            "id": "the-folder-is-the-workspace",
            "content": "The folder is the workspace"
        },
        {
            "id": "what-it-can-read",
            "content": "What it can read"
        },
        {
            "id": "what-it-can-change",
            "content": "What it can change"
        },
        {
            "id": "what-it-can-run",
            "content": "What it can run"
        },
        {
            "id": "what-it-cant-access",
            "content": "What it can't access"
        },
        {
            "id": "expanding-the-workspace",
            "content": "Expanding the workspace"
        },
        {
            "id": "putting-it-together",
            "content": "Putting it together"
        }
    ]
};
const toc = [
    {
        depth: 2,
        url: "#the-folder-is-the-workspace",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "The folder is the workspace"
        })
    },
    {
        depth: 2,
        url: "#what-it-can-read",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What it can read"
        })
    },
    {
        depth: 2,
        url: "#what-it-can-change",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What it can change"
        })
    },
    {
        depth: 2,
        url: "#what-it-can-run",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What it can run"
        })
    },
    {
        depth: 2,
        url: "#what-it-cant-access",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "What it can't access"
        })
    },
    {
        depth: 2,
        url: "#expanding-the-workspace",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Expanding the workspace"
        })
    },
    {
        depth: 2,
        url: "#putting-it-together",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: "Putting it together"
        })
    }
];
function _createMdxContent(props) {
    const _components = {
        blockquote: "blockquote",
        code: "code",
        h2: "h2",
        li: "li",
        ol: "ol",
        p: "p",
        pre: "pre",
        span: "span",
        strong: "strong",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "the-folder-is-the-workspace",
                children: "The folder is the workspace"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "In Module 1, you learned to navigate to a folder before starting Claude Code.\nThat wasn't a throwaway tip. It's the most important habit you'll build."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The folder you start Claude Code in becomes its workspace.\nIt can see every file inside that folder, including files nested in subfolders.\nIt reads them on its own, without asking, because reading is how it figures out what you're working with."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Think of it like inviting a colleague to sit at your desk.\nThey can look at everything spread out in front of them: your spreadsheets, your notes, the report you've been avoiding.\nThey can't see what's on someone else's desk across the room, and they definitely can't rummage through the filing cabinet in the other office.\nYour desk is the workspace."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is why starting Claude Code in the right folder matters.\nStart it in a folder full of sales reports, and it can read and work with every one of those reports.\nStart it in your home folder, and it's staring at thousands of files across your entire computer, most of which have nothing to do with what you're trying to accomplish."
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
                            " Before starting Claude Code, ask yourself: \"Which folder has the files I want to work with?\" Navigate there first, then type ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "claude"
                            }),
                            "."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-it-can-read",
                children: "What it can read"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code can read any file in your workspace folder, its subfolders, and even files outside your workspace if it needs to look something up.\nIt does this quietly, without a permission prompt, because reading doesn't change anything."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You can ask questions like:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"What's in this spreadsheet?\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"How many files are in this folder?\""
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            "\"Summarize the report in the ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                                children: "Q4"
                            }),
                            " subfolder.\""
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "\"Compare these two CSV files and tell me what's different.\""
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code reads the files and gives you an answer.\nYou don't need to open the files first or copy-paste anything.\nYou describe what you want to know."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "The read access is broad in practice.\nIf you start Claude Code in your ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "projects/marketing"
                    }),
                    " folder, it can read everything inside ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "projects/marketing/campaigns/"
                    }),
                    ", ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "projects/marketing/assets/"
                    }),
                    ", and every other subfolder.\nIt can also peek at files elsewhere on your computer if it needs context, like checking a system setting or referencing a file you mentioned by its full path."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-it-can-change",
                children: "What it can change"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's where the boundaries tighten."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code can create, edit, and delete files, but only inside the folder where you started it and its subfolders.\nIt can't reach outside that boundary to modify files elsewhere on your computer."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Before it changes anything, it asks your permission.\nYou saw this in Module 1: Claude Code shows you what it plans to do and waits for you to approve.\nA file rename, a new file, an edit to an existing document — each one gets a permission prompt."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Two layers keep you in control:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ol, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "The boundary."
                            }),
                            " Changes stay inside your workspace folder. Claude Code physically cannot modify files outside it."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "The permission prompt."
                            }),
                            " Even inside the boundary, every change needs your approval."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "The boundary isn't a polite suggestion, either.\nOn macOS, the operating system enforces it at a deep level, using the same kind of sandboxing that keeps apps on your phone from reading each other's data.\nLinux has a similar mechanism.\nEven if something goes wrong, the operating system itself blocks any attempt to write outside the workspace."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.blockquote, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Plain language:"
                            }),
                            " Think of your workspace folder as a fenced yard. Claude Code can rearrange everything inside the fence (with your permission). It can look over the fence at what's outside. But it can't reach over and move things in the neighbor's yard."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-it-can-run",
                children: "What it can run"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Beyond reading and editing files, Claude Code can run commands on your computer, the same kinds of things you'd type in the terminal yourself."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "This is how it does things like:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Processing a batch of images"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Converting file formats"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Running a script it created for you"
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.li, {
                        children: "Checking how much storage a folder is using"
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Commands are the most powerful thing Claude Code can do, and they get the strictest permissions.\nEvery command gets a permission prompt.\nWhen you approve a command for a specific project, Claude Code remembers that approval permanently for that project.\nFile edit approvals, by contrast, only last until you end the session."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "You don't need to understand what the commands mean.\nClaude Code explains what it's about to do in plain language before asking permission.\nIf a command description doesn't make sense to you, say no and ask Claude Code to explain further or try a different approach."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "what-it-cant-access",
                children: "What it can't access"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Claude Code has real limits on what it can reach."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Other computers and servers."
                    }),
                    " Claude Code works on your machine. It doesn't connect to your company's database, your team's shared drive (unless it's synced to a local folder), or remote servers."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Anything requiring a login."
                    }),
                    " It can't sign into websites, check your email, or access tools behind a password."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "The open internet (mostly)."
                    }),
                    " Claude Code doesn't browse the web the way you do. It can make specific requests, like downloading a file from a URL you give it, but it's not out there searching Google on your behalf."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                        children: "Other people's computers."
                    }),
                    " This one seems obvious, but worth saying: Claude Code only works with files on your machine."
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "These limits exist for good reasons, and they're worth keeping in mind when you're deciding whether Claude Code is the right tool for a task.\nFor anything that needs live web access or logins, Claude.ai in your browser is a better fit."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "expanding-the-workspace",
                children: "Expanding the workspace"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Sometimes the files you need live in two different folders.\nMaybe your data is in one place and your templates are somewhere else."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "You can expand Claude Code's workspace by adding extra folders.\nWhen you start Claude Code, add ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "--add-dir"
                    }),
                    " followed by the path to the extra folder:"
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
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                            className: "line",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                children: "claude --add-dir /Users/yourname/Documents/templates"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.p, {
                children: [
                    "Or, if Claude Code is already running, use the ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: "/add-dir"
                    }),
                    " command inside the conversation:"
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
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.code, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                            className: "line",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.span, {
                                children: "/add-dir /Users/yourname/Documents/templates"
                            })
                        })
                    })
                })
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Now Claude Code can read and work with files in both your original folder and the one you added.\nThe same permission rules apply: it asks before making changes in either location."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Most of the time, you won't need this.\nIf your files are organized in one place, the default workspace is enough.\nBut it's good to know the option exists when your work spans multiple folders."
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
                            " If you regularly work across the same set of folders, you can set this up permanently in your settings instead of typing it each time. We'll cover that in Module 8."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.h2, {
                id: "putting-it-together",
                children: "Putting it together"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Here's the short version:"
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Claude Code sees"
                            }),
                            " everything in your workspace folder and subfolders. Reading happens automatically."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Claude Code changes"
                            }),
                            " only files inside your workspace, and only with your permission."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Claude Code runs commands"
                            }),
                            " on your computer, with your permission for each one."
                        ]
                    }),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxs"])(_components.li, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.strong, {
                                children: "Claude Code can't reach"
                            }),
                            " other computers, the internet, or files outside the workspace for writes."
                        ]
                    }),
                    "\n"
                ]
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Start in the right folder. Review what it shows you. Say yes when you're ready."
            }),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$courses$2f$claude$2d$code$2d$nontechnical$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsx"])(_components.p, {
                children: "Next, you'll learn how to describe what you want so Claude Code gets it right the first time."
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
];

//# sourceMappingURL=courses_claude-code-nontechnical_content_docs_module-02_6616e2d8._.js.map