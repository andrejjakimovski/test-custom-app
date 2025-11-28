use shopify_function::prelude::*;
use shopify_function::Result;

generate_types!(
    query_path = "./src/run.graphql",
    schema_path = "./schema.graphql"
);

#[shopify_function]
fn run(input: input::ResponseData) -> Result<output::FunctionRunResult> {
    let mut operations: Vec<output::Operation> = vec![];
    
    // Track products already in cart
    let mut products_in_cart: Vec<String> = vec![];
    
    for line in &input.cart.lines {
        if let Some(merchandise) = &line.merchandise {
            // Add current product to tracked list
            if let Some(product) = &merchandise.product {
                products_in_cart.push(product.id.clone());
            }
        }
    }
    
    // Check each line for linked free products
    for line in &input.cart.lines {
        if let Some(merchandise) = &line.merchandise {
            if let Some(product) = &merchandise.product {
                // Check for linked_free_product metafield
                if let Some(metafields) = &product.metafields {
                    for metafield in metafields {
                        if let Some(value) = &metafield.value {
                            // Extract product variant ID from metafield
                            let linked_variant_id = value.clone();
                            
                            // Only add if not already in cart
                            if !products_in_cart.contains(&linked_variant_id) {
                                operations.push(output::Operation {
                                    expand: Some(output::ExpandOperation {
                                        cart_line_id: line.id.clone(),
                                        expanded_cart_items: vec![
                                            output::ExpandedItem {
                                                merchandise_id: linked_variant_id.clone(),
                                                quantity: 1,
                                                price: Some(output::Price {
                                                    percentage_decrease: Some(output::Percentage { value: 100.0 }),
                                                    fixed_amount: None,
                                                }),
                                                title: Some("Free Gift".to_string()),
                                                image: None,
                                            }
                                        ],
                                    }),
                                    merge: None,
                                    update: None,
                                });
                                
                                // Mark as added
                                products_in_cart.push(linked_variant_id);
                            }
                        }
                    }
                }
            }
        }
    }
    
    Ok(output::FunctionRunResult { operations })
}

