import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable(
    {providedIn: 'root'}
)
export class AddressService {
    private baseUrl = 'http://localhost:5046/api/DataGridWebApi';
    token: string
    constructor(private http: HttpClient){}

    getAddresses(loadOptions: any): Observable<any> {
        let params = new HttpParams();

        //paging
        if(loadOptions.skip !== undefined && loadOptions.take !== undefined)
        {
            params.set('page', loadOptions.skip / loadOptions.take + 1);
            params.set('pageSize', loadOptions.take);
        }

        // Sorting
        if (loadOptions.sort && loadOptions.sort.length > 0) {
            const sort = loadOptions.sort[0];
            params.set('sortBy', sort.selector);
            params.set('descending', sort.desc);
        }

         // Search panel input
        if (loadOptions.searchValue) {
            params.set('search', loadOptions.searchValue);
        }

        return this.http.get(`${this.baseUrl}/Addresses`, { params, withCredentials: true });
    }
    
    //adding
    addAddress(values: any): Observable<any> {
         return this.http.post(`${this.baseUrl}/InsertAddress`, values, {
            withCredentials: true
        });
    }

    //Update Address
    updateAddress(key: any, values: any): Observable<any> {
        return this.http.put(`${this.baseUrl}/UpdateAddress/${key}`, values, {
            withCredentials: true
        });
    }

    //Delete Address
    deleteAddress(key: any): Observable<any> {
        return this.http.delete(`${this.baseUrl}/DeleteAddress/${key}`, {
            withCredentials: true
        });
    }

}