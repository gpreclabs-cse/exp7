import { AfterContentInit, Component, ContentChildren, QueryList } from '@angular/core';
import { Tab } from '../tab/tab';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-tab-container',
  imports: [FormsModule,CommonModule],
  templateUrl: './tab-container.html',
  styleUrl: './tab-container.css'
})
export class TabContainer implements AfterContentInit{
  @ContentChildren(Tab) tabs!:QueryList<Tab>
  ngAfterContentInit(){
    const activeTab=this.tabs.filter(tab=>tab.active)
    if(activeTab.length==0)
    {
      this.selectTab(0);
    }
  }
  selectTab(index:number){
    this.tabs.forEach((tab,i)=>tab.active=(i==index));

  }
  
    

}