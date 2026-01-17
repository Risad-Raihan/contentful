module.exports = function (migration) {
  // 1. Create Category
  const category = migration.createContentType('category')
    .name('Category')
    .displayField('name');

  category.createField('name').name('Name').type('Symbol').required(true);
  category.createField('description').name('Description').type('Text');
  category.createField('icon').name('Icon').type('Symbol');
  category.createField('image').name('Image').type('Link').linkType('Asset');
  category.createField('imageUrl').name('Image URL').type('Symbol');

  // 2. Create Store
  const store = migration.createContentType('store')
    .name('Store')
    .displayField('name');

  store.createField('name').name('Name').type('Symbol').required(true);
  store.createField('description').name('Description').type('Text');
  store.createField('logo').name('Logo').type('Link').linkType('Asset');
  store.createField('logoUrl').name('Logo URL').type('Symbol');
  store.createField('website').name('Website').type('Symbol');
  store.createField('address').name('Address').type('Symbol');
  
  // JSON field for branches
  store.createField('branches').name('Branches').type('Object');
  
  store.createField('featured').name('Featured').type('Boolean');

  // Relationship: Store -> Many Categories
  store.createField('categories')
    .name('Categories')
    .type('Array')
    .items({
      type: 'Link',
      linkType: 'Entry',
      validations: [{ linkContentType: ['category'] }]
    });

  // 3. Create Discount
  const discount = migration.createContentType('discount')
    .name('Discount')
    .displayField('title');

  discount.createField('title').name('Title').type('Symbol').required(true);
  discount.createField('description').name('Description').type('Text');
  discount.createField('fullDescription').name('Full Description').type('Text');
  discount.createField('discountPercentage').name('Discount Percentage').type('Number');
  discount.createField('code').name('Code').type('Symbol');
  discount.createField('expiryDate').name('Expiry Date').type('Date');
  discount.createField('image').name('Image').type('Link').linkType('Asset');
  discount.createField('imageUrl').name('Image URL').type('Symbol');
  discount.createField('appliesToBranches').name('Applies To Branches').type('Object'); // Using JSON object for flexibility
  discount.createField('featured').name('Featured').type('Boolean');
  discount.createField('active').name('Active').type('Boolean');
  discount.createField('sourceUrl').name('Source URL').type('Symbol');

  // Relationship: Discount -> One Store
  discount.createField('store')
    .name('Store')
    .type('Link')
    .linkType('Entry')
    .validations([{ linkContentType: ['store'] }]);

  // Relationship: Discount -> Single Category
  discount.createField('category')
    .name('Category')
    .type('Link')
    .linkType('Entry')
    .validations([{ linkContentType: ['category'] }]);
};