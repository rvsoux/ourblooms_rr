
import supabase from '../supabase'

// Create a new order
export async function createOrder(customer, items, total) {
  const { data: userData, error: userError } =
    await supabase.auth.getUser()

  if (userError || !userData.user) {
    return {
      data: null,
      error: userError || new Error('Please log in.')
    }
  }

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: userData.user.id,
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

// Get all orders for the logged-in customer
export async function getMyOrders() {
  const { data: userData, error: userError } =
    await supabase.auth.getUser()

  if (userError || !userData.user) {
    return {
      data: null,
      error: userError || new Error('Please log in.')
    }
  }

  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*, products(name))')
    .eq('user_id', userData.user.id)
    .order('created_at', { ascending: false })

  return { data, error }
}


