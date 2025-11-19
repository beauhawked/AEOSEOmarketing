// SEO & AEO Schema Generator
// Main Application Logic

class SchemaGenerator {
    constructor() {
        this.schemaType = null;
        this.formContainer = document.getElementById('formContainer');
        this.outputSection = document.getElementById('outputSection');
        this.schemaOutput = document.getElementById('schemaOutput');
        this.validationResult = document.getElementById('validationResult');

        this.init();
    }

    init() {
        // Schema type selector event
        document.getElementById('schemaType').addEventListener('change', (e) => {
            this.schemaType = e.target.value;
            this.renderForm();
        });

        // Copy button event
        document.getElementById('copyBtn').addEventListener('click', () => {
            this.copyToClipboard();
        });

        // Validate button event
        document.getElementById('validateBtn').addEventListener('click', () => {
            this.validateSchema();
        });
    }

    renderForm() {
        if (!this.schemaType) {
            this.showPlaceholder();
            return;
        }

        this.formContainer.classList.add('active');

        const formGenerators = {
            'article': () => this.generateArticleForm(),
            'faq': () => this.generateFAQForm(),
            'howto': () => this.generateHowToForm(),
            'organization': () => this.generateOrganizationForm(),
            'person': () => this.generatePersonForm(),
            'product': () => this.generateProductForm(),
            'localbusiness': () => this.generateLocalBusinessForm(),
            'breadcrumb': () => this.generateBreadcrumbForm(),
            'event': () => this.generateEventForm(),
            'video': () => this.generateVideoForm(),
            'recipe': () => this.generateRecipeForm(),
            'review': () => this.generateReviewForm()
        };

        const formHTML = formGenerators[this.schemaType]?.() || '';
        this.formContainer.innerHTML = formHTML;

        // Add event listeners for dynamic forms
        this.addDynamicFormListeners();
    }

    showPlaceholder() {
        this.formContainer.innerHTML = `
            <div class="placeholder">
                <svg class="placeholder-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p>Select a schema type above to get started</p>
            </div>
        `;
        this.outputSection.style.display = 'none';
    }

    // ==================== FORM GENERATORS ====================

    generateArticleForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Headline<span class="required">*</span></label>
                    <input type="text" name="headline" class="form-input" required placeholder="Article Title">
                </div>

                <div class="form-group">
                    <label class="form-label">Description<span class="required">*</span></label>
                    <textarea name="description" class="form-textarea" required placeholder="Brief description of the article"></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Article URL<span class="required">*</span></label>
                    <input type="url" name="url" class="form-input" required placeholder="https://example.com/article">
                </div>

                <div class="form-group">
                    <label class="form-label">Image URL<span class="required">*</span></label>
                    <input type="url" name="image" class="form-input" required placeholder="https://example.com/image.jpg">
                    <span class="form-hint">Recommended: 1200x630px or larger</span>
                </div>

                <div class="form-group">
                    <label class="form-label">Author Name<span class="required">*</span></label>
                    <input type="text" name="authorName" class="form-input" required placeholder="John Doe">
                </div>

                <div class="form-group">
                    <label class="form-label">Publisher Name<span class="required">*</span></label>
                    <input type="text" name="publisherName" class="form-input" required placeholder="Company Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Publisher Logo URL<span class="required">*</span></label>
                    <input type="url" name="publisherLogo" class="form-input" required placeholder="https://example.com/logo.png">
                    <span class="form-hint">Recommended: Square logo, 600x600px</span>
                </div>

                <div class="form-group">
                    <label class="form-label">Date Published<span class="required">*</span></label>
                    <input type="datetime-local" name="datePublished" class="form-input" required>
                </div>

                <div class="form-group">
                    <label class="form-label">Date Modified<span class="optional">(optional)</span></label>
                    <input type="datetime-local" name="dateModified" class="form-input">
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateFAQForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">FAQ Title<span class="required">*</span></label>
                    <input type="text" name="faqTitle" class="form-input" required placeholder="Frequently Asked Questions">
                </div>

                <div class="form-group">
                    <label class="form-label">Questions & Answers</label>
                    <div id="faqItems" class="list-items">
                        <div class="list-item" data-index="0">
                            <div class="list-item-header">
                                <span class="list-item-title">Q&A #1</span>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Question<span class="required">*</span></label>
                                <input type="text" name="question_0" class="form-input" required placeholder="What is your question?">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Answer<span class="required">*</span></label>
                                <textarea name="answer_0" class="form-textarea" required placeholder="Your detailed answer here..."></textarea>
                            </div>
                        </div>
                    </div>
                    <button type="button" class="btn-add" id="addFAQItem">+ Add Another Question</button>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateHowToForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">How-To Title<span class="required">*</span></label>
                    <input type="text" name="howtoTitle" class="form-input" required placeholder="How to...">
                </div>

                <div class="form-group">
                    <label class="form-label">Description<span class="required">*</span></label>
                    <textarea name="description" class="form-textarea" required placeholder="Brief overview of the guide"></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Image URL<span class="optional">(optional)</span></label>
                    <input type="url" name="image" class="form-input" placeholder="https://example.com/image.jpg">
                </div>

                <div class="form-group">
                    <label class="form-label">Total Time<span class="optional">(optional)</span></label>
                    <input type="text" name="totalTime" class="form-input" placeholder="PT30M (30 minutes in ISO 8601 format)">
                    <span class="form-hint">Format: PT#H#M (e.g., PT1H30M = 1 hour 30 minutes)</span>
                </div>

                <div class="form-group">
                    <label class="form-label">Steps</label>
                    <div id="howtoSteps" class="list-items">
                        <div class="list-item" data-index="0">
                            <div class="list-item-header">
                                <span class="list-item-title">Step #1</span>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Step Name<span class="required">*</span></label>
                                <input type="text" name="stepName_0" class="form-input" required placeholder="Step title">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Step Description<span class="required">*</span></label>
                                <textarea name="stepText_0" class="form-textarea" required placeholder="Detailed instructions for this step..."></textarea>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Step Image URL<span class="optional">(optional)</span></label>
                                <input type="url" name="stepImage_0" class="form-input" placeholder="https://example.com/step-image.jpg">
                            </div>
                        </div>
                    </div>
                    <button type="button" class="btn-add" id="addHowToStep">+ Add Another Step</button>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateOrganizationForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Organization Name<span class="required">*</span></label>
                    <input type="text" name="orgName" class="form-input" required placeholder="Company Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Website URL<span class="required">*</span></label>
                    <input type="url" name="url" class="form-input" required placeholder="https://example.com">
                </div>

                <div class="form-group">
                    <label class="form-label">Logo URL<span class="required">*</span></label>
                    <input type="url" name="logo" class="form-input" required placeholder="https://example.com/logo.png">
                </div>

                <div class="form-group">
                    <label class="form-label">Description<span class="optional">(optional)</span></label>
                    <textarea name="description" class="form-textarea" placeholder="Brief description of your organization"></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Phone Number<span class="optional">(optional)</span></label>
                    <input type="tel" name="telephone" class="form-input" placeholder="+1-555-555-5555">
                </div>

                <div class="form-group">
                    <label class="form-label">Email<span class="optional">(optional)</span></label>
                    <input type="email" name="email" class="form-input" placeholder="contact@example.com">
                </div>

                <div class="form-group">
                    <label class="form-label">Social Media URLs<span class="optional">(optional)</span></label>
                    <textarea name="sameAs" class="form-textarea" placeholder="One URL per line:
https://facebook.com/yourpage
https://twitter.com/yourhandle
https://linkedin.com/company/yourcompany"></textarea>
                    <span class="form-hint">Enter one social media URL per line</span>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generatePersonForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Full Name<span class="required">*</span></label>
                    <input type="text" name="personName" class="form-input" required placeholder="John Doe">
                </div>

                <div class="form-group">
                    <label class="form-label">Job Title<span class="optional">(optional)</span></label>
                    <input type="text" name="jobTitle" class="form-input" placeholder="CEO, Developer, etc.">
                </div>

                <div class="form-group">
                    <label class="form-label">Website/Profile URL<span class="optional">(optional)</span></label>
                    <input type="url" name="url" class="form-input" placeholder="https://example.com/profile">
                </div>

                <div class="form-group">
                    <label class="form-label">Image URL<span class="optional">(optional)</span></label>
                    <input type="url" name="image" class="form-input" placeholder="https://example.com/photo.jpg">
                </div>

                <div class="form-group">
                    <label class="form-label">Description<span class="optional">(optional)</span></label>
                    <textarea name="description" class="form-textarea" placeholder="Brief bio or description"></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Email<span class="optional">(optional)</span></label>
                    <input type="email" name="email" class="form-input" placeholder="john@example.com">
                </div>

                <div class="form-group">
                    <label class="form-label">Social Media URLs<span class="optional">(optional)</span></label>
                    <textarea name="sameAs" class="form-textarea" placeholder="One URL per line:
https://twitter.com/username
https://linkedin.com/in/username"></textarea>
                    <span class="form-hint">Enter one social media URL per line</span>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateProductForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Product Name<span class="required">*</span></label>
                    <input type="text" name="productName" class="form-input" required placeholder="Product Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Description<span class="required">*</span></label>
                    <textarea name="description" class="form-textarea" required placeholder="Product description"></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Image URL<span class="required">*</span></label>
                    <input type="url" name="image" class="form-input" required placeholder="https://example.com/product.jpg">
                </div>

                <div class="form-group">
                    <label class="form-label">Brand Name<span class="optional">(optional)</span></label>
                    <input type="text" name="brand" class="form-input" placeholder="Brand Name">
                </div>

                <div class="form-group">
                    <label class="form-label">SKU<span class="optional">(optional)</span></label>
                    <input type="text" name="sku" class="form-input" placeholder="SKU-123456">
                </div>

                <div class="form-group">
                    <label class="form-label">Price<span class="required">*</span></label>
                    <input type="number" step="0.01" name="price" class="form-input" required placeholder="99.99">
                </div>

                <div class="form-group">
                    <label class="form-label">Currency<span class="required">*</span></label>
                    <input type="text" name="priceCurrency" class="form-input" required placeholder="USD" value="USD">
                </div>

                <div class="form-group">
                    <label class="form-label">Availability<span class="required">*</span></label>
                    <select name="availability" class="form-select" required>
                        <option value="https://schema.org/InStock">In Stock</option>
                        <option value="https://schema.org/OutOfStock">Out of Stock</option>
                        <option value="https://schema.org/PreOrder">Pre-Order</option>
                    </select>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateLocalBusinessForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Business Name<span class="required">*</span></label>
                    <input type="text" name="businessName" class="form-input" required placeholder="Business Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Business Type<span class="required">*</span></label>
                    <select name="businessType" class="form-select" required>
                        <option value="Restaurant">Restaurant</option>
                        <option value="Store">Store</option>
                        <option value="LocalBusiness">Local Business</option>
                        <option value="ProfessionalService">Professional Service</option>
                        <option value="HealthAndBeautyBusiness">Health & Beauty</option>
                        <option value="AutoRepair">Auto Repair</option>
                    </select>
                </div>

                <div class="form-group">
                    <label class="form-label">Street Address<span class="required">*</span></label>
                    <input type="text" name="streetAddress" class="form-input" required placeholder="123 Main St">
                </div>

                <div class="form-group">
                    <label class="form-label">City<span class="required">*</span></label>
                    <input type="text" name="addressLocality" class="form-input" required placeholder="City">
                </div>

                <div class="form-group">
                    <label class="form-label">State/Region<span class="required">*</span></label>
                    <input type="text" name="addressRegion" class="form-input" required placeholder="State">
                </div>

                <div class="form-group">
                    <label class="form-label">Postal Code<span class="required">*</span></label>
                    <input type="text" name="postalCode" class="form-input" required placeholder="12345">
                </div>

                <div class="form-group">
                    <label class="form-label">Country<span class="required">*</span></label>
                    <input type="text" name="addressCountry" class="form-input" required placeholder="US">
                </div>

                <div class="form-group">
                    <label class="form-label">Phone Number<span class="required">*</span></label>
                    <input type="tel" name="telephone" class="form-input" required placeholder="+1-555-555-5555">
                </div>

                <div class="form-group">
                    <label class="form-label">Website URL<span class="optional">(optional)</span></label>
                    <input type="url" name="url" class="form-input" placeholder="https://example.com">
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateBreadcrumbForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Breadcrumb Items</label>
                    <div id="breadcrumbItems" class="list-items">
                        <div class="list-item" data-index="0">
                            <div class="list-item-header">
                                <span class="list-item-title">Home</span>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Name<span class="required">*</span></label>
                                <input type="text" name="bcName_0" class="form-input" required placeholder="Home" value="Home">
                            </div>
                            <div class="form-group">
                                <label class="form-label">URL<span class="required">*</span></label>
                                <input type="url" name="bcUrl_0" class="form-input" required placeholder="https://example.com">
                            </div>
                        </div>
                    </div>
                    <button type="button" class="btn-add" id="addBreadcrumbItem">+ Add Breadcrumb Level</button>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateEventForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Event Name<span class="required">*</span></label>
                    <input type="text" name="eventName" class="form-input" required placeholder="Event Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Description<span class="required">*</span></label>
                    <textarea name="description" class="form-textarea" required placeholder="Event description"></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Start Date & Time<span class="required">*</span></label>
                    <input type="datetime-local" name="startDate" class="form-input" required>
                </div>

                <div class="form-group">
                    <label class="form-label">End Date & Time<span class="optional">(optional)</span></label>
                    <input type="datetime-local" name="endDate" class="form-input">
                </div>

                <div class="form-group">
                    <label class="form-label">Location Name<span class="required">*</span></label>
                    <input type="text" name="locationName" class="form-input" required placeholder="Venue Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Address<span class="required">*</span></label>
                    <input type="text" name="locationAddress" class="form-input" required placeholder="123 Main St, City, State 12345">
                </div>

                <div class="form-group">
                    <label class="form-label">Event URL<span class="optional">(optional)</span></label>
                    <input type="url" name="url" class="form-input" placeholder="https://example.com/event">
                </div>

                <div class="form-group">
                    <label class="form-label">Image URL<span class="optional">(optional)</span></label>
                    <input type="url" name="image" class="form-input" placeholder="https://example.com/event-image.jpg">
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateVideoForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Video Title<span class="required">*</span></label>
                    <input type="text" name="videoName" class="form-input" required placeholder="Video Title">
                </div>

                <div class="form-group">
                    <label class="form-label">Description<span class="required">*</span></label>
                    <textarea name="description" class="form-textarea" required placeholder="Video description"></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Thumbnail URL<span class="required">*</span></label>
                    <input type="url" name="thumbnailUrl" class="form-input" required placeholder="https://example.com/thumbnail.jpg">
                </div>

                <div class="form-group">
                    <label class="form-label">Upload Date<span class="required">*</span></label>
                    <input type="date" name="uploadDate" class="form-input" required>
                </div>

                <div class="form-group">
                    <label class="form-label">Content URL<span class="required">*</span></label>
                    <input type="url" name="contentUrl" class="form-input" required placeholder="https://example.com/video.mp4">
                    <span class="form-hint">Direct link to video file</span>
                </div>

                <div class="form-group">
                    <label class="form-label">Embed URL<span class="optional">(optional)</span></label>
                    <input type="url" name="embedUrl" class="form-input" placeholder="https://youtube.com/embed/...">
                </div>

                <div class="form-group">
                    <label class="form-label">Duration<span class="optional">(optional)</span></label>
                    <input type="text" name="duration" class="form-input" placeholder="PT1M30S (1 min 30 sec)">
                    <span class="form-hint">ISO 8601 format: PT#M#S</span>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateRecipeForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Recipe Name<span class="required">*</span></label>
                    <input type="text" name="recipeName" class="form-input" required placeholder="Recipe Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Description<span class="required">*</span></label>
                    <textarea name="description" class="form-textarea" required placeholder="Recipe description"></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Image URL<span class="required">*</span></label>
                    <input type="url" name="image" class="form-input" required placeholder="https://example.com/recipe.jpg">
                </div>

                <div class="form-group">
                    <label class="form-label">Prep Time<span class="optional">(optional)</span></label>
                    <input type="text" name="prepTime" class="form-input" placeholder="PT15M">
                    <span class="form-hint">ISO 8601 format: PT#H#M</span>
                </div>

                <div class="form-group">
                    <label class="form-label">Cook Time<span class="optional">(optional)</span></label>
                    <input type="text" name="cookTime" class="form-input" placeholder="PT30M">
                </div>

                <div class="form-group">
                    <label class="form-label">Total Time<span class="optional">(optional)</span></label>
                    <input type="text" name="totalTime" class="form-input" placeholder="PT45M">
                </div>

                <div class="form-group">
                    <label class="form-label">Yield<span class="optional">(optional)</span></label>
                    <input type="text" name="recipeYield" class="form-input" placeholder="4 servings">
                </div>

                <div class="form-group">
                    <label class="form-label">Ingredients<span class="optional">(optional)</span></label>
                    <textarea name="ingredients" class="form-textarea" placeholder="One ingredient per line:
2 cups flour
1 cup sugar
3 eggs"></textarea>
                    <span class="form-hint">Enter one ingredient per line</span>
                </div>

                <div class="form-group">
                    <label class="form-label">Instructions<span class="optional">(optional)</span></label>
                    <textarea name="instructions" class="form-textarea" placeholder="Step-by-step instructions..."></textarea>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    generateReviewForm() {
        return `
            <form class="schema-form" id="schemaForm">
                <div class="form-group">
                    <label class="form-label">Item Being Reviewed<span class="required">*</span></label>
                    <input type="text" name="itemName" class="form-input" required placeholder="Product/Service Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Review Author<span class="required">*</span></label>
                    <input type="text" name="authorName" class="form-input" required placeholder="Reviewer Name">
                </div>

                <div class="form-group">
                    <label class="form-label">Review Body<span class="required">*</span></label>
                    <textarea name="reviewBody" class="form-textarea" required placeholder="Write the review..."></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Rating (1-5)<span class="required">*</span></label>
                    <input type="number" name="ratingValue" class="form-input" required min="1" max="5" step="0.1" placeholder="4.5">
                </div>

                <div class="form-group">
                    <label class="form-label">Review Date<span class="required">*</span></label>
                    <input type="date" name="datePublished" class="form-input" required>
                </div>

                <button type="submit" class="btn-generate">Generate Schema</button>
            </form>
        `;
    }

    // ==================== DYNAMIC FORM LISTENERS ====================

    addDynamicFormListeners() {
        const form = document.getElementById('schemaForm');
        if (!form) return;

        // Form submit event
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generateSchema(new FormData(form));
        });

        // FAQ add button
        const addFAQBtn = document.getElementById('addFAQItem');
        if (addFAQBtn) {
            addFAQBtn.addEventListener('click', () => this.addFAQItem());
        }

        // How-To add button
        const addHowToBtn = document.getElementById('addHowToStep');
        if (addHowToBtn) {
            addHowToBtn.addEventListener('click', () => this.addHowToStep());
        }

        // Breadcrumb add button
        const addBreadcrumbBtn = document.getElementById('addBreadcrumbItem');
        if (addBreadcrumbBtn) {
            addBreadcrumbBtn.addEventListener('click', () => this.addBreadcrumbItem());
        }
    }

    addFAQItem() {
        const container = document.getElementById('faqItems');
        const index = container.children.length;
        const item = document.createElement('div');
        item.className = 'list-item';
        item.dataset.index = index;
        item.innerHTML = `
            <div class="list-item-header">
                <span class="list-item-title">Q&A #${index + 1}</span>
                <button type="button" class="btn-remove" onclick="this.closest('.list-item').remove()">Remove</button>
            </div>
            <div class="form-group">
                <label class="form-label">Question<span class="required">*</span></label>
                <input type="text" name="question_${index}" class="form-input" required placeholder="What is your question?">
            </div>
            <div class="form-group">
                <label class="form-label">Answer<span class="required">*</span></label>
                <textarea name="answer_${index}" class="form-textarea" required placeholder="Your detailed answer here..."></textarea>
            </div>
        `;
        container.appendChild(item);
    }

    addHowToStep() {
        const container = document.getElementById('howtoSteps');
        const index = container.children.length;
        const item = document.createElement('div');
        item.className = 'list-item';
        item.dataset.index = index;
        item.innerHTML = `
            <div class="list-item-header">
                <span class="list-item-title">Step #${index + 1}</span>
                <button type="button" class="btn-remove" onclick="this.closest('.list-item').remove()">Remove</button>
            </div>
            <div class="form-group">
                <label class="form-label">Step Name<span class="required">*</span></label>
                <input type="text" name="stepName_${index}" class="form-input" required placeholder="Step title">
            </div>
            <div class="form-group">
                <label class="form-label">Step Description<span class="required">*</span></label>
                <textarea name="stepText_${index}" class="form-textarea" required placeholder="Detailed instructions for this step..."></textarea>
            </div>
            <div class="form-group">
                <label class="form-label">Step Image URL<span class="optional">(optional)</span></label>
                <input type="url" name="stepImage_${index}" class="form-input" placeholder="https://example.com/step-image.jpg">
            </div>
        `;
        container.appendChild(item);
    }

    addBreadcrumbItem() {
        const container = document.getElementById('breadcrumbItems');
        const index = container.children.length;
        const item = document.createElement('div');
        item.className = 'list-item';
        item.dataset.index = index;
        item.innerHTML = `
            <div class="list-item-header">
                <span class="list-item-title">Level ${index + 1}</span>
                <button type="button" class="btn-remove" onclick="this.closest('.list-item').remove()">Remove</button>
            </div>
            <div class="form-group">
                <label class="form-label">Name<span class="required">*</span></label>
                <input type="text" name="bcName_${index}" class="form-input" required placeholder="Page Name">
            </div>
            <div class="form-group">
                <label class="form-label">URL<span class="required">*</span></label>
                <input type="url" name="bcUrl_${index}" class="form-input" required placeholder="https://example.com/page">
            </div>
        `;
        container.appendChild(item);
    }

    // ==================== SCHEMA GENERATION ====================

    generateSchema(formData) {
        const generators = {
            'article': () => this.generateArticleSchema(formData),
            'faq': () => this.generateFAQSchema(formData),
            'howto': () => this.generateHowToSchema(formData),
            'organization': () => this.generateOrganizationSchema(formData),
            'person': () => this.generatePersonSchema(formData),
            'product': () => this.generateProductSchema(formData),
            'localbusiness': () => this.generateLocalBusinessSchema(formData),
            'breadcrumb': () => this.generateBreadcrumbSchema(formData),
            'event': () => this.generateEventSchema(formData),
            'video': () => this.generateVideoSchema(formData),
            'recipe': () => this.generateRecipeSchema(formData),
            'review': () => this.generateReviewSchema(formData)
        };

        const schema = generators[this.schemaType]?.();
        if (schema) {
            this.displaySchema(schema);
        }
    }

    generateArticleSchema(formData) {
        return {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": formData.get('headline'),
            "description": formData.get('description'),
            "image": formData.get('image'),
            "author": {
                "@type": "Person",
                "name": formData.get('authorName')
            },
            "publisher": {
                "@type": "Organization",
                "name": formData.get('publisherName'),
                "logo": {
                    "@type": "ImageObject",
                    "url": formData.get('publisherLogo')
                }
            },
            "datePublished": formData.get('datePublished'),
            "dateModified": formData.get('dateModified') || formData.get('datePublished'),
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": formData.get('url')
            }
        };
    }

    generateFAQSchema(formData) {
        const questions = [];
        let index = 0;

        while (formData.get(`question_${index}`)) {
            questions.push({
                "@type": "Question",
                "name": formData.get(`question_${index}`),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": formData.get(`answer_${index}`)
                }
            });
            index++;
        }

        return {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": questions
        };
    }

    generateHowToSchema(formData) {
        const steps = [];
        let index = 0;

        while (formData.get(`stepName_${index}`)) {
            const step = {
                "@type": "HowToStep",
                "name": formData.get(`stepName_${index}`),
                "text": formData.get(`stepText_${index}`)
            };

            const stepImage = formData.get(`stepImage_${index}`);
            if (stepImage) {
                step.image = stepImage;
            }

            steps.push(step);
            index++;
        }

        const schema = {
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": formData.get('howtoTitle'),
            "description": formData.get('description'),
            "step": steps
        };

        const image = formData.get('image');
        if (image) schema.image = image;

        const totalTime = formData.get('totalTime');
        if (totalTime) schema.totalTime = totalTime;

        return schema;
    }

    generateOrganizationSchema(formData) {
        const schema = {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": formData.get('orgName'),
            "url": formData.get('url'),
            "logo": formData.get('logo')
        };

        const description = formData.get('description');
        if (description) schema.description = description;

        const telephone = formData.get('telephone');
        if (telephone) schema.telephone = telephone;

        const email = formData.get('email');
        if (email) schema.email = email;

        const sameAs = formData.get('sameAs');
        if (sameAs) {
            schema.sameAs = sameAs.split('\n').filter(url => url.trim());
        }

        return schema;
    }

    generatePersonSchema(formData) {
        const schema = {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": formData.get('personName')
        };

        const jobTitle = formData.get('jobTitle');
        if (jobTitle) schema.jobTitle = jobTitle;

        const url = formData.get('url');
        if (url) schema.url = url;

        const image = formData.get('image');
        if (image) schema.image = image;

        const description = formData.get('description');
        if (description) schema.description = description;

        const email = formData.get('email');
        if (email) schema.email = email;

        const sameAs = formData.get('sameAs');
        if (sameAs) {
            schema.sameAs = sameAs.split('\n').filter(url => url.trim());
        }

        return schema;
    }

    generateProductSchema(formData) {
        return {
            "@context": "https://schema.org",
            "@type": "Product",
            "name": formData.get('productName'),
            "description": formData.get('description'),
            "image": formData.get('image'),
            "brand": formData.get('brand') ? {
                "@type": "Brand",
                "name": formData.get('brand')
            } : undefined,
            "sku": formData.get('sku') || undefined,
            "offers": {
                "@type": "Offer",
                "price": formData.get('price'),
                "priceCurrency": formData.get('priceCurrency'),
                "availability": formData.get('availability')
            }
        };
    }

    generateLocalBusinessSchema(formData) {
        return {
            "@context": "https://schema.org",
            "@type": formData.get('businessType'),
            "name": formData.get('businessName'),
            "address": {
                "@type": "PostalAddress",
                "streetAddress": formData.get('streetAddress'),
                "addressLocality": formData.get('addressLocality'),
                "addressRegion": formData.get('addressRegion'),
                "postalCode": formData.get('postalCode'),
                "addressCountry": formData.get('addressCountry')
            },
            "telephone": formData.get('telephone'),
            "url": formData.get('url') || undefined
        };
    }

    generateBreadcrumbSchema(formData) {
        const items = [];
        let index = 0;

        while (formData.get(`bcName_${index}`)) {
            items.push({
                "@type": "ListItem",
                "position": index + 1,
                "name": formData.get(`bcName_${index}`),
                "item": formData.get(`bcUrl_${index}`)
            });
            index++;
        }

        return {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": items
        };
    }

    generateEventSchema(formData) {
        const schema = {
            "@context": "https://schema.org",
            "@type": "Event",
            "name": formData.get('eventName'),
            "description": formData.get('description'),
            "startDate": formData.get('startDate'),
            "location": {
                "@type": "Place",
                "name": formData.get('locationName'),
                "address": formData.get('locationAddress')
            }
        };

        const endDate = formData.get('endDate');
        if (endDate) schema.endDate = endDate;

        const url = formData.get('url');
        if (url) schema.url = url;

        const image = formData.get('image');
        if (image) schema.image = image;

        return schema;
    }

    generateVideoSchema(formData) {
        const schema = {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "name": formData.get('videoName'),
            "description": formData.get('description'),
            "thumbnailUrl": formData.get('thumbnailUrl'),
            "uploadDate": formData.get('uploadDate'),
            "contentUrl": formData.get('contentUrl')
        };

        const embedUrl = formData.get('embedUrl');
        if (embedUrl) schema.embedUrl = embedUrl;

        const duration = formData.get('duration');
        if (duration) schema.duration = duration;

        return schema;
    }

    generateRecipeSchema(formData) {
        const schema = {
            "@context": "https://schema.org",
            "@type": "Recipe",
            "name": formData.get('recipeName'),
            "description": formData.get('description'),
            "image": formData.get('image')
        };

        const prepTime = formData.get('prepTime');
        if (prepTime) schema.prepTime = prepTime;

        const cookTime = formData.get('cookTime');
        if (cookTime) schema.cookTime = cookTime;

        const totalTime = formData.get('totalTime');
        if (totalTime) schema.totalTime = totalTime;

        const recipeYield = formData.get('recipeYield');
        if (recipeYield) schema.recipeYield = recipeYield;

        const ingredients = formData.get('ingredients');
        if (ingredients) {
            schema.recipeIngredient = ingredients.split('\n').filter(i => i.trim());
        }

        const instructions = formData.get('instructions');
        if (instructions) schema.recipeInstructions = instructions;

        return schema;
    }

    generateReviewSchema(formData) {
        return {
            "@context": "https://schema.org",
            "@type": "Review",
            "itemReviewed": {
                "@type": "Thing",
                "name": formData.get('itemName')
            },
            "author": {
                "@type": "Person",
                "name": formData.get('authorName')
            },
            "reviewBody": formData.get('reviewBody'),
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": formData.get('ratingValue'),
                "bestRating": "5",
                "worstRating": "1"
            },
            "datePublished": formData.get('datePublished')
        };
    }

    // ==================== DISPLAY & UTILITIES ====================

    displaySchema(schema) {
        // Clean up undefined values
        const cleanSchema = JSON.parse(JSON.stringify(schema));

        // Format as script tag for HubSpot
        const schemaScript = `<script type="application/ld+json">\n${JSON.stringify(cleanSchema, null, 2)}\n</script>`;

        this.schemaOutput.querySelector('code').textContent = schemaScript;
        this.outputSection.style.display = 'block';

        // Scroll to output
        this.outputSection.scrollIntoView({ behavior: 'smooth' });

        // Clear validation result
        this.validationResult.style.display = 'none';
        this.validationResult.className = 'validation-result';
    }

    copyToClipboard() {
        const schemaText = this.schemaOutput.querySelector('code').textContent;

        navigator.clipboard.writeText(schemaText).then(() => {
            this.showToast('Schema copied to clipboard!');
        }).catch(() => {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = schemaText;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.showToast('Schema copied to clipboard!');
        });
    }

    validateSchema() {
        try {
            const schemaText = this.schemaOutput.querySelector('code').textContent;
            const scriptContent = schemaText.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);

            if (scriptContent && scriptContent[1]) {
                const schema = JSON.parse(scriptContent[1]);

                // Basic validation
                if (schema['@context'] && schema['@type']) {
                    this.validationResult.className = 'validation-result success';
                    this.validationResult.innerHTML = `
                        <strong>✓ Valid Schema</strong><br>
                        Type: ${schema['@type']}<br>
                        <small>Test with <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener">Google's Rich Results Test</a> for complete validation.</small>
                    `;
                } else {
                    throw new Error('Missing required @context or @type');
                }
            }
        } catch (error) {
            this.validationResult.className = 'validation-result error';
            this.validationResult.innerHTML = `<strong>✗ Invalid Schema</strong><br>${error.message}`;
        }
    }

    showToast(message) {
        // Remove existing toast if any
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = 'toast show';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new SchemaGenerator();
});
