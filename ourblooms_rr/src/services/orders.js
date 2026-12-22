
import supabase from '../supabase'

// Create a new order
export async function createOrder(customer, items, total) {
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      customer_name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      total: total
    })
    .select()
    .single()

  if (orderError) {
    return { data: null, error: orderError }
  }

  const orderItems = items.map((item) => ({
    order_id: order.id,
    product_id: item.id,
    quantity: item.quantity,
    unit_price: item.price
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)

  if (itemsError) {
    return { data: null, error: itemsError }
  }

  return { data: order, error: null }
}

// Get one order by ID
export async function getOrderById(id) {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*, products(name))')
    .eq('id', id)
    .single()

  return { data, error }
}
