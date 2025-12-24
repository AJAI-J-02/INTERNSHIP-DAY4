import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products:any[]=[];

  constructor(private apiservice:Apiservice,private cdr:ChangeDetectorRef){}

  ngOnInit()// for loading the page to angular
  {
    this.apiservice.getproduct().subscribe((data:any) =>{//for getting the data from apiservice function and store(subscribing in the data) in the data
    this.products=data;//here the data is store to products.ts
    console.log(data)
    this.cdr.detectChanges()
      
     

    });

}
}
