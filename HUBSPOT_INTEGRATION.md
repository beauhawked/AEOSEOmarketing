# HubSpot Integration Guide

Complete guide for integrating SEO and AEO Schema markup into your HubSpot pages and blog posts.

## Table of Contents
- [Overview](#overview)
- [Integration Methods](#integration-methods)
- [Step-by-Step Instructions](#step-by-step-instructions)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Testing Your Schema](#testing-your-schema)

## Overview

Schema markup (structured data) helps search engines understand your content better, leading to:
- Enhanced search results (rich snippets)
- Improved click-through rates
- Better voice search optimization (AEO)
- Increased visibility in search engines

## Integration Methods

There are **four main methods** to add schema markup to HubSpot:

### Method 1: Page-Level Footer HTML (Recommended for Individual Pages)
Best for: Single pages with unique content

**Steps:**
1. Open your HubSpot page in the editor
2. Click **Settings** (gear icon) in the top-right
3. Go to **Advanced Options** → **Footer HTML**
4. Paste your generated schema markup
5. Click **Update** and **Publish**

**Pros:**
- Easy to implement
- Page-specific markup
- No coding knowledge required

**Cons:**
- Must be added to each page individually

---

### Method 2: Template-Level Header (Recommended for Multiple Pages)
Best for: Multiple pages using the same template

**Steps:**
1. Go to **Marketing** → **Files and Templates** → **Design Tools**
2. Find and edit your template
3. Locate the `<head>` section
4. Add your schema markup before the closing `</head>` tag
5. **Publish** the template
6. All pages using this template will include the schema

**Pros:**
- Apply to multiple pages at once
- Centralized management
- Automatic updates

**Cons:**
- Requires template editing access
- Less flexible for page-specific data

---

### Method 3: Custom HTML Module (Most Flexible)
Best for: Drag-and-drop editors, dynamic content

**Steps:**
1. Open your page in the HubSpot editor
2. Click **Add** → **Custom HTML**
3. Paste your schema markup into the HTML module
4. Drag the module to your page (typically in the header or footer area)
5. Make it **invisible** by wrapping in `<div style="display:none;">`
6. **Publish** your page

**Pros:**
- Works with drag-and-drop pages
- Easy to update
- Visual placement control

**Cons:**
- Requires adding module to each page
- Module can be accidentally deleted

---

### Method 4: Global Footer (Site-Wide)
Best for: Organization schema, site-wide information

**Steps:**
1. Go to **Settings** → **Website** → **Pages**
2. Scroll to **Site Header HTML** or **Site Footer HTML**
3. Paste your schema markup
4. **Save** settings

**Pros:**
- Applies to entire website
- Set once, forget it
- Perfect for Organization schema

**Cons:**
- Not suitable for page-specific content
- Requires admin access

---

## Step-by-Step Instructions

### For Blog Posts

**Best Method:** Template-Level Header or Page-Level Footer

1. **Generate Article Schema** using the tool
   - Fill in: Title, Description, Author, Publisher, Dates
   - Click **Generate Schema**
   - Click **Copy to Clipboard**

2. **Add to HubSpot Blog Post:**
   - Open your blog post in the editor
   - Click **Settings** → **Advanced Options** → **Footer HTML**
   - Paste the schema markup
   - **Publish** the post

3. **For Multiple Blog Posts:**
   - Edit your blog template instead
   - Add the schema to the template's `<head>` section
   - Use HubSpot's `{{ content.title }}`, `{{ content.author_name }}` variables for dynamic data

### For Landing Pages

**Best Method:** Custom HTML Module or Page-Level Footer

1. **Generate Appropriate Schema** (Article, How-To, FAQ, etc.)
2. **Add via Custom HTML Module:**
   - Drag **Custom HTML** module to your page
   - Paste:
   ```html
   <div style="display:none;">
     <script type="application/ld+json">
     {
       "@context": "https://schema.org",
       "@type": "Article",
       ...
     }
     </script>
   </div>
   ```
   - Position at bottom of page
   - **Publish**

### For Company/Organization Pages

**Best Method:** Global Site Footer

1. **Generate Organization Schema**
   - Include: Name, Logo, Contact Info, Social Links
2. **Add to Global Footer:**
   - Settings → Website → Pages → Site Footer HTML
   - Paste schema markup
   - **Save**

---

## Best Practices

### 1. Use Appropriate Schema Types
- **Blog Posts:** Article Schema
- **Product Pages:** Product Schema
- **FAQ Pages:** FAQ Schema
- **How-To Guides:** HowTo Schema
- **About Page:** Organization Schema
- **Author/Team Pages:** Person Schema
- **Event Pages:** Event Schema
- **Store Locators:** LocalBusiness Schema

### 2. Keep Data Accurate
- ✅ **DO:** Use real, accurate information
- ✅ **DO:** Update schema when content changes
- ✅ **DO:** Match visible content with schema data
- ❌ **DON'T:** Add false or misleading information
- ❌ **DON'T:** Include hidden content not visible on page

### 3. Avoid Duplicate Schema
- Only add schema once per page
- Don't stack multiple identical schema types
- Use BreadcrumbList for navigation, not multiple schemas

### 4. Use High-Quality Images
- Minimum 1200x630px for articles
- Square logos (600x600px) for organizations
- Multiple image sizes when possible

### 5. Follow Schema.org Guidelines
- Use correct property names
- Include all required fields
- Use ISO 8601 format for dates/times

---

## Troubleshooting

### Schema Not Showing in Google Search Console

**Possible Causes:**
1. **Recently Added:** Google can take 1-4 weeks to process
2. **Indexing Issue:** Submit URL to Google Search Console
3. **Validation Errors:** Test with Rich Results Test

**Solution:**
- Wait 2-4 weeks for Google to crawl
- Request re-indexing in Search Console
- Fix validation errors

---

### Validation Errors in Google Rich Results Test

**Common Errors:**

| Error | Cause | Fix |
|-------|-------|-----|
| "Missing required field" | Required property not included | Add all required fields |
| "Invalid date format" | Wrong date format | Use ISO 8601: `2024-01-15T10:30:00Z` |
| "Image not accessible" | Image URL broken/blocked | Use publicly accessible image URL |
| "Invalid URL" | Malformed URL | Use full URL with https:// |

**Steps to Fix:**
1. Copy your schema markup
2. Go to [Google Rich Results Test](https://search.google.com/test/rich-results)
3. Paste schema and test
4. Fix reported errors
5. Re-test until valid
6. Update on HubSpot

---

### Schema Appears as Text on Page

**Cause:** Schema not wrapped in `<script>` tag or accidentally visible

**Solution:**
```html
<!-- CORRECT -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  ...
}
</script>

<!-- If using Custom HTML Module, wrap in hidden div -->
<div style="display:none;">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    ...
  }
  </script>
</div>
```

---

### Multiple Schema Types on One Page

**You CAN have multiple different schema types:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  ...
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  ...
}
</script>
```

This is valid and recommended for comprehensive markup.

---

## Testing Your Schema

### Step 1: Validate with Google Rich Results Test
1. Publish your HubSpot page
2. Go to: https://search.google.com/test/rich-results
3. Enter your page URL
4. Review results and fix errors

### Step 2: Check in Google Search Console
1. Go to: https://search.google.com/search-console
2. Navigate to **Enhancements**
3. View schema type reports (Articles, FAQs, etc.)
4. Monitor for errors and warnings

### Step 3: Test with Schema Markup Validator
1. Go to: https://validator.schema.org/
2. Paste your schema or enter URL
3. Verify structure and properties

### Step 4: Preview Rich Results
1. Use Google's Rich Results Test
2. Check the **Preview** section
3. See how it might appear in search results

---

## Dynamic Schema with HubSpot Variables

For blog templates, use HubSpot's HubL variables:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "{{ content.title }}",
  "description": "{{ content.meta_description }}",
  "image": "{{ content.featured_image }}",
  "author": {
    "@type": "Person",
    "name": "{{ content.author_name }}"
  },
  "publisher": {
    "@type": "Organization",
    "name": "{{ site_settings.company_name }}",
    "logo": {
      "@type": "ImageObject",
      "url": "{{ site_settings.company_logo }}"
    }
  },
  "datePublished": "{{ content.publish_date }}",
  "dateModified": "{{ content.updated }}"
}
</script>
```

This automatically populates schema with blog post data!

---

## Additional Resources

- **Google Rich Results Test:** https://search.google.com/test/rich-results
- **Schema.org Documentation:** https://schema.org/
- **Google Search Central:** https://developers.google.com/search/docs/appearance/structured-data
- **HubSpot Academy:** https://academy.hubspot.com/
- **JSON-LD Playground:** https://json-ld.org/playground/

---

## Support

For issues or questions:
1. Test schema with Google's tools first
2. Check HubSpot's documentation
3. Refer to Schema.org specifications
4. Review this guide's troubleshooting section

**Remember:** Schema markup is invisible to users but powerful for SEO and AEO optimization!
