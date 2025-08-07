import { Component } from '@angular/core';
import { Workbook } from 'exceljs';
import saveAs from 'file-saver';
import { exportDataGrid } from 'devextreme/excel_exporter';
import { DxDataGridModule } from 'devextreme-angular/ui/data-grid';
import { DxButtonModule } from 'devextreme-angular/ui/button';
// import * as AspNetData from 'devextreme-aspnet-data-nojquery';
import CustomStore from 'devextreme/data/custom_store';
import { HttpClient } from '@angular/common/http';
import { AddressService } from './addressService';

@Component({
    selector: 'pal-data',
    templateUrl: './pal.component.html',
    styleUrls: ['./pal.component.css'],
    imports:[
        DxDataGridModule,
        DxButtonModule
    ]
})
export class PalDataComponent  {

    // dataSource: AspNetData.CustomStore;
    dataSource: any;
    url: string;


    constructor(private http: HttpClient, private addressService: AddressService) {
        this.url = 'http://localhost:5046/api/DataGridWebApi';
        
        this.dataSource = new CustomStore({
            key: 'id',

            //load
            load: (loadOptions: any) => {
                return this.addressService.getAddresses(loadOptions).toPromise().then((data: any)=> {
                    return {
                        data: data.data,
                        totalCount: data.totalCount,
                        page: data.page,
                        pageSize: data.pageSize
                    }
                }).catch((err : any)=> {
                    throw `Data load Error: ${err}`
                });
            },
            
            //insert
            insert: (values: any) => {
                return this.addressService.addAddress(values).toPromise().then().catch((err:any)=> {throw `Data adding Error: ${err}`});
            },
            
            //update
            update: (key: any, values: any) => {
                return this.addressService.updateAddress(key, values).toPromise().then().catch((err:any)=> {throw `Data Update Error: ${err}`});
            },

            //delete
            remove: (key: any) => {
                return this.addressService.deleteAddress(key).toPromise().then(key => {return key;}).catch((err: any) => {throw `Delete data Error ${err}`})
            }
        });
    }
    
    exportGrid(e){
        if(e.format === 'xlsx') {
            const workbook = new Workbook();
            const worksheet = workbook.addWorksheet("Main sheet");
            exportDataGrid({
                worksheet: worksheet, 
                component: e.component,
                autoFilterEnabled: true
            }).then(function() {
                workbook.xlsx.writeBuffer().then(function(buffer) { 
                    saveAs(new Blob([buffer], { type: "application/octet-stream" }), "DataGrid.xlsx"); 
                }); 
            });
            e.cancel = true; 
        }
    }
} 

