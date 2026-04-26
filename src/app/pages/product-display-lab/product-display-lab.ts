import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


// ╔══════════════════════════════════════════════════════════════════╗
// ║  PRODUCT DISPLAY LAB                                             ║
// ║  Learn Angular fundamentals one concept at a time                ║
// ║                                                                  ║
// ║  CONCEPTS COVERED:                                               ║
// ║  1. Properties — storing data your template can read             ║
// ║  2. Arrays of objects — a list of products                       ║
// ║  3. {{ interpolation }} — displaying data in HTML                ║
// ║  4. *ngFor — looping through an array                            ║
// ║  5. (click) — handling user clicks                               ║
// ║  6. *ngIf — showing/hiding elements                              ║
// ║  7. Methods — functions that change your data                    ║
// ╚══════════════════════════════════════════════════════════════════╝


@Component({
  selector: 'app-product-display-lab',
  imports: [FormsModule, CommonModule],
  templateUrl: './product-display-lab.html',
  styleUrl: './product-display-lab.css',
})
export class ProductDisplayLab {

  //Object craetion this is where we are creating the object wwe are using in our project.
  //objects in typecript are also known as properties, the properties are just variables 
  // we can use here and also display in our html with {{ propertyName }}

  interpolation = 0;

  labTitle: String = 'Perfomance Parts Catalog';
  currentSection = 'all';

  //CONCEPT 2, ARRAY OF OBJECTs
  // --------------------------------------
  //An Array is a list, each iyem in this list is an object, an object
  //  is a thing with named 
  // values, example is user [name: aldo, age: 27], user is the object and 
  // there is two keys and two values, age and name are the keys -the 
  // name of variables- with the values being 'aldo', and 27. 
   
 products = [
    {
      id: 1,
      name: 'Turbo Kit',
      brand: 'GReddy',
      price: 2499,
      category: 'forced-induction',
      inStock: true,
      rating: 4.8,
      description: 'Complete bolt-on turbo kit. Includes manifold, downpipe, intercooler, and all hardware.',
      horsepower: '+85 HP'
    },
    {
      id: 2,
      name: 'Cat-Back Exhaust',
      brand: 'Borla',
      price: 1149,
      category: 'exhaust',
      inStock: true,
      rating: 4.6,
      description: 'Stainless steel cat-back exhaust system. Deep tone, no drone.',
      horsepower: '+12 HP'
    },
    {
      id: 3,
      name: 'Cold Air Intake',
      brand: 'K&N',
      price: 349,
      category: 'intake',
      inStock: true,
      rating: 4.3,
      description: 'High-flow cold air intake with reusable cotton filter.',
      horsepower: '+8 HP'
    },
    {
      id: 4,
      name: 'Coilover Suspension',
      brand: 'Ohlins',
      price: 2899,
      category: 'suspension',
      inStock: false,
      rating: 4.9,
      description: '32-way adjustable coilovers. Track-tested, street-friendly.',
      horsepower: 'Handling'
    },
    {
      id: 5,
      name: 'Big Brake Kit',
      brand: 'Brembo',
      price: 1899,
      category: 'brakes',
      inStock: true,
      rating: 4.7,
      description: '4-piston calipers with slotted rotors. Serious stopping power.',
      horsepower: 'Braking'
    },
    {
      id: 6,
      name: 'ECU Tune',
      brand: 'EcuTek',
      price: 699,
      category: 'electronics',
      inStock: true,
      rating: 4.5,
      description: 'Custom ECU calibration. Optimized fueling, timing, and boost maps.',
      horsepower: '+25 HP'
    }
  ];

  // ─────────────────────────────────────────────
  // CONCEPT 3: TRACKING STATE WITH PROPERTIES
  // ─────────────────────────────────────────────
  // "State" just means "what's happening right now."
  //
  // selectedProduct starts as null (nothing selected).
  // When someone clicks a product, we SET it to that product.
  // The HTML checks: is selectedProduct null?
  //   - If yes → hide the detail panel
  //   - If no  → show it with *ngIf
  //
  // This is the same pattern as your code:
  //   result = 0;           ← starts at 0
  //   this.result = ...     ← gets updated when add() runs
  
  selectedProduct: any = null;

  // ─────────────────────────────────────────────
  // CONCEPT 4: METHODS (ACTIONS)
  // ─────────────────────────────────────────────
  // Methods are functions that DO things.
  // The HTML calls them with (click)="methodName()"
  //
  // Same as your code:
  //   add() { this.result = Number(this.A) + this.B; }
  //
  // The template triggers the method → the method updates a property
  // → Angular automatically re-renders the HTML. That's the magic.


  // When a product card is clicked, store it so we can show details.
  // This is like your addToUserFN() — it takes an argument and does
  // something with it.

  selectProduct(product: any){
    // IF they click ht esame product, close the details panel. 
    //Otherwise, show new product. 
    if(this.selectedProduct?.id === product.id) {
      this.selectedProduct = null
    } else {
      this.selectedProduct = product
    }
  }

  //Close the detail panel (set selectedProduct back to null)
  closeDetail() {
    this.selectedProduct = null;
  }

   // Format a number as a dollar price.
  // We could use Angular's built-in "currency" pipe for this,
  // but writing it as a method first helps you understand
  // what pipes do under the hood.
  formatPrice(price: number): string {
    return '$' + price.toLocaleString();
  }


  // Returns a CSS class name based on stock status.
  // This shows how methods can return values the template uses.
  getStockClass(inStock: boolean): string {
    return inStock ? 'in-stock' : 'out-of-stock';
  }

   // Generate star display based on rating
  getStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.3;
    return '★'.repeat(fullStars) + (hasHalf ? '½' : '');
  }

   // ─────────────────────────────────────────────
  // CONCEPT 5: FILTERING (STRETCH GOAL)
  // ─────────────────────────────────────────────
  // Once you understand everything above, filtering is just:
  // "return a NEW array that only has items matching a condition"
  //
  // This uses .filter() — a built-in JavaScript array method.
  // array.filter() goes through each item and keeps it only if
  // the function returns true.

  activeFilter = 'all';

  setFilter(filter: string) {
    this.activeFilter = filter;
    // Close detail panel when switching filters
    this.selectedProduct = null;
  }

  // This is a GETTER — it looks like a property but runs logic.
  // The template reads it like {{ filteredProducts }} but behind
  // the scenes it's running this function every time Angular
  // checks for changes.
  get filteredProducts() {
    if (this.activeFilter === 'all') {
      return this.products;
    }
    if (this.activeFilter === 'in-stock') {
      return this.products.filter(p => p.inStock === true);
    }
    if (this.activeFilter === 'out-of-stock') {
      return this.products.filter(p => p.inStock === false);
    }
    // Filter by category
    return this.products.filter(p => p.category === this.activeFilter);
  }

  // Get unique categories from the products array
  get categories(): string[] {
    // Set automatically removes duplicates
    return [...new Set(this.products.map(p => p.category))];
  }
}



